import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { ENERGY_MONTHS } from "@/data/energy";
import { PROJECTS } from "@/data/projects";
import { SCHEMES } from "@/data/schemes";
import { LESSONS } from "@/data/learning";
import { SUGGESTIONS, WASTAGE_REPORTS } from "@/data/community";
import { commit } from "@/api/client";

const STORAGE_KEY = "urjasetu-store-v2";
const AppContext = createContext(null);

const USERS = [
  {
    id: "u-meera",
    name: "Meera Hegde",
    email: "meera@urjasetu.local",
    password: "community123",
    role: "user",
    active: true,
    phone: "9845012345",
    city: "Bengaluru",
    householdSize: 4,
    discom: "BESCOM",
  },
  {
    id: "u-ananya",
    name: "Ananya Rao",
    email: "ananya@urjasetu.local",
    password: "admin123",
    role: "admin",
    active: true,
    phone: "9845098765",
    city: "Bengaluru",
    householdSize: 2,
    discom: "BESCOM",
  },
  {
    id: "u-ravi",
    name: "Ravi Poojary",
    email: "ravi@urjasetu.local",
    password: "community123",
    role: "user",
    active: false,
    phone: "9845077001",
    city: "Udupi",
    householdSize: 5,
    discom: "MESCOM",
  },
];

function seed() {
  return {
    version: 1,
    users: USERS.map((user) => ({ ...user, demo: true })),
    sessionUserId: null,
    projects: PROJECTS.map((project) => ({ ...project, classification: "Demonstration", interests: [] })),
    suggestions: SUGGESTIONS,
    wastage: WASTAGE_REPORTS,
    leads: [],
    campaignJoins: { "audit-week": ["u-meera"] },
    calculations: [],
    notifications: [
      {
        id: "n1",
        userId: "u-meera",
        title: "Tumakuru file is with the ESCOM",
        body: "The ward committee submitted the interconnection papers. This is a sample update.",
        href: "/app/projects/tumakuru-solar-commons",
        read: false,
        createdAt: "2026-12-02T09:00:00.000Z",
      },
      {
        id: "n2",
        userId: "u-meera",
        title: "Scheme pages were reviewed",
        body: "PM Surya Ghar figures on this portal still need a check on the official site before you apply.",
        href: "/app/schemes/pm-surya-ghar",
        read: false,
        createdAt: "2026-12-11T09:00:00.000Z",
      },
      {
        id: "n3",
        userId: "u-meera",
        title: "A quiz is ready when you are",
        body: "Solar basics takes about four questions. Scores stay in this browser.",
        href: "/app/learn",
        read: true,
        createdAt: "2026-12-01T09:00:00.000Z",
      },
    ],
    lessons: LESSONS,
    schemes: SCHEMES,
    quizAttempts: [],
    progress: { "u-meera": { "energy-conservation": true } },
    energyMonths: ENERGY_MONTHS,
    messages: [],
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (parsed.version !== 1) return seed();
    const defaults = seed();
    const mergeById = (baseItems = [], storedItems = []) => {
      const storedById = new Map(storedItems.map((item) => [item.id, item]));
      const baseIds = new Set(baseItems.map((item) => item.id));
      return [
        ...baseItems.map((item) => ({ ...item, ...(storedById.get(item.id) || {}) })),
        ...storedItems.filter((item) => !baseIds.has(item.id)),
      ];
    };
    return {
      ...defaults,
      ...parsed,
      users: (parsed.users || defaults.users).map((user) => ({ ...user, demo: user.demo ?? true })),
      projects: mergeById(defaults.projects, parsed.projects),
      schemes: mergeById(defaults.schemes, parsed.schemes).map((scheme) => {
        const current = defaults.schemes.find((item) => item.id === scheme.id);
        const stored = parsed.schemes?.find((item) => item.id === scheme.id);
        return current && stored && !stored.edited && current.updated > (stored.updated || "")
          ? { ...scheme, ...current }
          : scheme;
      }),
    };
  } catch {
    return seed();
  }
}

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function reducer(state, action) {
  const { type, payload } = action;
  switch (type) {
    case "LOGIN":
      return { ...state, sessionUserId: payload };
    case "LOGOUT":
      return { ...state, sessionUserId: null };
    case "REGISTER":
      return { ...state, users: [...state.users, payload.user], sessionUserId: payload.user.id };
    case "UPDATE_USER":
      return {
        ...state,
        users: state.users.map((user) => (user.id === payload.id ? { ...user, ...payload.patch } : user)),
      };
    case "ADD_PROJECT":
      return { ...state, projects: [payload, ...state.projects] };
    case "UPDATE_PROJECT":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === payload.id ? { ...project, ...payload.patch } : project
        ),
      };
    case "DELETE_PROJECT":
      return { ...state, projects: state.projects.filter((project) => project.id !== payload) };
    case "ADD_INTEREST":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === payload.projectId
            ? { ...project, interests: [...(project.interests || []), payload.interest] }
            : project
        ),
      };
    case "ADD_SUGGESTION":
      return { ...state, suggestions: [payload, ...state.suggestions] };
    case "SET_SUGGESTION_STATUS":
      return {
        ...state,
        suggestions: state.suggestions.map((item) =>
          item.id === payload.id ? { ...item, status: payload.status, reviewNote: payload.reviewNote || item.reviewNote } : item
        ),
      };
    case "ADD_WASTAGE":
      return { ...state, wastage: [payload, ...state.wastage] };
    case "ADD_LEAD":
      return { ...state, leads: [payload, ...state.leads] };
    case "TOGGLE_CAMPAIGN": {
      const current = state.campaignJoins[payload.campaignId] || [];
      const exists = current.includes(payload.userId);
      const next = exists ? current.filter((id) => id !== payload.userId) : [...current, payload.userId];
      return { ...state, campaignJoins: { ...state.campaignJoins, [payload.campaignId]: next } };
    }
    case "SAVE_CALCULATION":
      return { ...state, calculations: [payload, ...state.calculations] };
    case "ADD_NOTIFICATION":
      return { ...state, notifications: [payload, ...state.notifications] };
    case "MARK_NOTIFICATION":
      return {
        ...state,
        notifications: state.notifications.map((item) =>
          item.id === payload ? { ...item, read: true } : item
        ),
      };
    case "MARK_ALL_NOTIFICATIONS":
      return {
        ...state,
        notifications: state.notifications.map((item) =>
          item.userId === payload ? { ...item, read: true } : item
        ),
      };
    case "ADD_LESSON":
      return { ...state, lessons: [payload, ...state.lessons] };
    case "UPDATE_LESSON":
      return {
        ...state,
        lessons: state.lessons.map((lesson) => (lesson.slug === payload.slug ? { ...lesson, ...payload.patch } : lesson)),
      };
    case "ADD_SCHEME":
      return { ...state, schemes: [payload, ...state.schemes] };
    case "UPDATE_SCHEME":
      return {
        ...state,
        schemes: state.schemes.map((scheme) =>
          scheme.id === payload.id ? { ...scheme, ...payload.patch, edited: true } : scheme
        ),
      };
    case "ADD_QUIZ_ATTEMPT":
      return { ...state, quizAttempts: [payload, ...state.quizAttempts] };
    case "MARK_PROGRESS":
      return {
        ...state,
        progress: {
          ...state.progress,
          [payload.userId]: { ...(state.progress[payload.userId] || {}), [payload.key]: true },
        },
      };
    case "UPDATE_ENERGY":
      return {
        ...state,
        energyMonths: state.energyMonths.map((month) =>
          month.id === payload.id ? { ...month, ...payload.patch } : month
        ),
      };
    case "ADD_MESSAGE":
      return { ...state, messages: [payload, ...state.messages] };
    case "RESET":
      return seed();
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const session = state.users.find((user) => user.id === state.sessionUserId) || null;

  const api = useMemo(() => {
    const notify = (partial) => {
      if (localStorage.getItem("urjasetu-notifications") === "off") return;
      dispatch({
        type: "ADD_NOTIFICATION",
        payload: {
          id: uid("n"),
          read: false,
          createdAt: new Date().toISOString(),
          userId: state.sessionUserId,
          ...partial,
        },
      });
    };

    return {
      async login(email, password) {
        const user = state.users.find((item) => item.email.toLowerCase() === email.trim().toLowerCase());
        if (!user || user.password !== password) throw new Error("Those details do not match an account.");
        if (!user.active) throw new Error("This account is deactivated. Ask an administrator to restore it.");
        await commit(dispatch, "LOGIN", user.id);
        return user;
      },
      async logout() {
        await commit(dispatch, "LOGOUT");
      },
      async register(form) {
        const email = form.email.trim().toLowerCase();
        if (state.users.some((user) => user.email.toLowerCase() === email)) {
          throw new Error("An account with this email already exists.");
        }
        const user = {
          id: uid("u"),
          name: form.name.trim(),
          email,
          password: form.password,
          role: "user",
          demo: true,
          active: true,
          phone: form.phone.trim(),
          city: form.city.trim(),
          district: (form.district || "").trim(),
          state: (form.state || "").trim() || "Karnataka",
          householdCategory: form.householdCategory || "Household",
          monthlyConsumptionKwh: Number(form.monthlyConsumptionKwh) || null,
          solarStatus: form.solarStatus || "Unknown",
          preferredEnergySource: form.preferredEnergySource || "Not specified",
          createdAt: new Date().toISOString(),
          householdSize: Number(form.householdSize) || 1,
          discom: form.discom.trim() || "BESCOM",
        };
        await commit(dispatch, "REGISTER", { user });
        return user;
      },
      async updateUser(id, patch) {
        await commit(dispatch, "UPDATE_USER", { id, patch });
      },
      async addProject(project) {
        const record = {
          ...project,
          id: uid("p"),
          classification: "Community-submitted",
          interests: [],
          progress: Number(project.progress) || 0,
          households: Number(project.households) || 0,
          capacityKw: Number(project.capacityKw) || 0,
          budget: Number(project.budget) || 0,
          lat: Number(project.lat) || 12.97,
          lng: Number(project.lng) || 77.59,
          updates: project.updates || [
            {
              date: new Date().toISOString().slice(0, 10),
              title: "Proposal submitted",
              detail: "Submitted from the community portal. It is not an approval.",
            },
          ],
        };
        await commit(dispatch, "ADD_PROJECT", record);
        notify({
          title: "Proposal saved",
          body: `${record.name} is on the register as ${record.status}.`,
          href: `/app/projects/${record.id}`,
        });
        return record;
      },
      async updateProject(id, patch) {
        await commit(dispatch, "UPDATE_PROJECT", { id, patch });
      },
      async deleteProject(id) {
        await commit(dispatch, "DELETE_PROJECT", id);
      },
      async addInterest(projectId, interest) {
        await commit(dispatch, "ADD_INTEREST", { projectId, interest: { ...interest, id: uid("int"), createdAt: new Date().toISOString() } });
        notify({
          title: "Interest registered",
          body: "The project team can see your household on the interest list. This does not reserve a share.",
          href: `/app/projects/${projectId}`,
        });
      },
      async addSuggestion(suggestion) {
        const record = { ...suggestion, id: uid("sug"), status: "Pending", createdAt: new Date().toISOString() };
        await commit(dispatch, "ADD_SUGGESTION", record);
        notify({ title: "Suggestion received", body: record.title, href: "/app/participation" });
      },
      async setSuggestionStatus(id, status, reviewNote) {
        await commit(dispatch, "SET_SUGGESTION_STATUS", { id, status, reviewNote });
      },
      async addWastage(report) {
        await commit(dispatch, "ADD_WASTAGE", { ...report, id: uid("w"), status: "Received", createdAt: new Date().toISOString() });
        notify({ title: "Wastage note received", body: report.place, href: "/app/participation" });
      },
      async addLead(lead) {
        await commit(dispatch, "ADD_LEAD", { ...lead, id: uid("lead"), createdAt: new Date().toISOString() });
        notify({ title: "Solar interest saved", body: "An administrator can see this on the community desk.", href: "/app/participation" });
      },
      async toggleCampaign(campaignId) {
        if (!state.sessionUserId) throw new Error("Sign in to join a campaign.");
        await commit(dispatch, "TOGGLE_CAMPAIGN", { campaignId, userId: state.sessionUserId });
      },
      async saveCalculation(calculation) {
        const record = { ...calculation, id: uid("calc"), userId: state.sessionUserId, createdAt: new Date().toISOString() };
        await commit(dispatch, "SAVE_CALCULATION", record);
        notify({ title: "Calculation saved", body: "Find it again on the solar calculator page.", href: "/app/calculator" });
      },
      async markNotification(id) {
        await commit(dispatch, "MARK_NOTIFICATION", id);
      },
      async markAllNotifications() {
        if (!state.sessionUserId) return;
        await commit(dispatch, "MARK_ALL_NOTIFICATIONS", state.sessionUserId);
      },
      async addLesson(lesson) {
        await commit(dispatch, "ADD_LESSON", lesson);
      },
      async updateLesson(slug, patch) {
        await commit(dispatch, "UPDATE_LESSON", { slug, patch });
      },
      async addScheme(scheme) {
        await commit(dispatch, "ADD_SCHEME", { ...scheme, verified: false, edited: false });
      },
      async updateScheme(id, patch) {
        await commit(dispatch, "UPDATE_SCHEME", { id, patch });
      },
      async addQuizAttempt(attempt) {
        await commit(dispatch, "ADD_QUIZ_ATTEMPT", { ...attempt, id: uid("quiz"), userId: state.sessionUserId, createdAt: new Date().toISOString() });
      },
      async markProgress(key) {
        if (!state.sessionUserId) return;
        await commit(dispatch, "MARK_PROGRESS", { userId: state.sessionUserId, key });
      },
      async updateEnergy(id, patch) {
        await commit(dispatch, "UPDATE_ENERGY", { id, patch });
      },
      async addMessage(message) {
        await commit(dispatch, "ADD_MESSAGE", { ...message, id: uid("msg"), createdAt: new Date().toISOString(), status: "New" });
      },
      async resetDemo() {
        localStorage.removeItem(STORAGE_KEY);
        await commit(dispatch, "RESET");
      },
      notify,
    };
  }, [state.sessionUserId, state.users]);

  const value = { ...state, session, ...api };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
