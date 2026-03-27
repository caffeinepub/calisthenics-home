import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useWorkoutHistory() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["workoutHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCurrentUserWorkoutHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStats() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCurrentUserStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLogWorkout() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      routineName,
      durationSeconds,
    }: {
      routineName: string;
      durationSeconds: number;
    }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.logWorkout(null, [], BigInt(durationSeconds), routineName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workoutHistory"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}
