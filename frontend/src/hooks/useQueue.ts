import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { queueService } from '../services/api/queue.service';

export const useQueue = () => {
  const queryClient = useQueryClient();

  const queueQuery = useQuery({
    queryKey: ['queue'],
    queryFn: queueService.getLiveQueue,
    refetchInterval: 30000, // Refresh every 30s
  });

  const joinMutation = useMutation({
    mutationFn: queueService.joinQueue,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  return {
    queue: queueQuery.data ?? [],
    isLoading: queueQuery.isLoading,
    joinQueue: joinMutation.mutateAsync,
    isJoining: joinMutation.isPending,
  };
};