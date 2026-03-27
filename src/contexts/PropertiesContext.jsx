/* eslint-disable react-refresh/only-export-components */

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useFetch as fetchMockProperties } from "../utils/useFetch";

const LOCAL_STORAGE_KEY = "properties";

const PropertiesContext = createContext(null);

export function PropertiesProvider({ children }) {
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");

  const query = useQuery({
    queryKey: ["properties"],
    queryFn: async () => {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch (err) {
          console.warn("Failed to parse properties from localStorage:", err);
        }
      }

      const data = await fetchMockProperties("mock-properties");
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
      return data;
    },
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
    onSuccess: (data) => {
      // Keep localStorage in sync for other parts of the app (e.g. refresh/edits)
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
      } catch (err) {
        console.warn("Unable to write properties to localStorage:", err);
      }
    },
  });

  const setProperties = useCallback(
    (properties) => {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(properties));
      } catch (err) {
        console.warn("Unable to write properties to localStorage:", err);
      }
      queryClient.setQueryData(["properties"], properties);
    },
    [queryClient]
  );

  const updateProperty = useCallback(
    (id, updates) => {
      const current = queryClient.getQueryData(["properties"]) || [];
      const updated = current.map((p) => (p.id === id ? { ...p, ...updates } : p));
      setProperties(updated);
    },
    [queryClient, setProperties]
  );

  const resetProperties = useCallback(() => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    queryClient.invalidateQueries(["properties"]);
  }, [queryClient]);

  const value = useMemo(
    () => ({
      properties: query.data,
      isLoading: query.isLoading,
      error: query.error,
      refetch: query.refetch,
      setProperties,
      updateProperty,
      resetProperties,
      searchQuery,
      setSearchQuery,
    }),
    [
      query.data,
      query.isLoading,
      query.error,
      query.refetch,
      setProperties,
      updateProperty,
      resetProperties,
      searchQuery,
      setSearchQuery,
    ]
  );

  return <PropertiesContext.Provider value={value}>{children}</PropertiesContext.Provider>;
}

export function useProperties() {
  const context = useContext(PropertiesContext);
  if (!context) {
    throw new Error("useProperties must be used within a PropertiesProvider");
  }
  return context;
}
