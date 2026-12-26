
import axios from "axios";

const API_BASE_URL = "http://localhost:5005/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/* FOOD PROFILE */

export const saveFoodProfile = async (profile) => {
  const response = await fetch(
    `${API_BASE_URL}/food-profiles`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(profile),
    }
  );

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(
      data.message || "Failed to save food profile."
    );
  }

  return data;
};

/* PACKAGING ANALYSIS */

export const analyzePackaging = async (foodProfile) => {
  const response = await api.post(
    "/packaging/analyze",
    foodProfile
  );

  return response.data;
};

/* PACKAGING COMPARISON */

export const comparePackaging = async (foodProfile) => {
  const response = await api.post(
    "/comparison/compare",
    foodProfile
  );

  return response.data;
};

/* PACKAGING OPTIMIZATION */

export const optimizePackaging = async (foodProfile) => {
  const response = await api.post(
    "/optimization/optimize",
    foodProfile
  );

  return response.data;
};

/* PACKAGING DESIGNS */

export const savePackagingDesign = async (design) => {
  const response = await api.post(
    "/designs",
    design
  );

  return response.data;
};

export const getPackagingDesigns = async () => {
  const response = await api.get("/designs");

  return response.data;
};

export const getPackagingDesign = async (id) => {
  const response = await api.get(
    `/designs/${id}`
  );

  return response.data;
};

export const deletePackagingDesign = async (id) => {
  const response = await api.delete(
    `/designs/${id}`
  );

  return response.data;
};

/* COPILOT */

export const chatWithCopilot = async ({
  message,
  context,
  history,
}) => {
  const response = await api.post(
    "/copilot/chat",
    {
      message,
      context,
      history,
    }
  );

  return response.data;
};

/*
  Legacy local history helpers.

  These are kept temporarily so older components
  that still import them do not break.

  New Design History should use MongoDB through
  /api/designs.
*/

const HISTORY_KEY = "packlab_history";

export const getHistory = () => {
  try {
    const saved = localStorage.getItem(
      HISTORY_KEY
    );

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed)
      ? parsed
      : [];
  } catch (error) {
    console.error(
      "PackLab history load error:",
      error
    );

    return [];
  }
};

export const saveHistory = (report) => {
  try {
    const existing = getHistory();

    const now = new Date();

    const historyEntry = {
      ...report,

      historyId:
        report.historyId ||
        `PKL-${now.getTime()}`,

      createdAt:
        report.createdAt ||
        now.toISOString(),
    };

    const updated = [
      historyEntry,

      ...existing.filter(
        (item) =>
          item.historyId !==
          historyEntry.historyId
      ),
    ];

    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(updated)
    );

    return historyEntry;
  } catch (error) {
    console.error(
      "PackLab history save error:",
      error
    );

    return null;
  }
};

export const deleteHistory = (historyId) => {
  try {
    const existing = getHistory();

    const updated = existing.filter(
      (item) =>
        item.historyId !== historyId
    );

    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(updated)
    );

    return updated;
  } catch (error) {
    console.error(
      "PackLab history delete error:",
      error
    );

    return getHistory();
  }
};

export const clearHistory = () => {
  localStorage.removeItem(
    HISTORY_KEY
  );
};

export default api;

