import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../services/api';

export function useAsyncData(fetchFn, deps = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result ?? []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch, setData };
}

export function useCrud(service, { entityName = 'Item', onSuccess } = {}) {
  const [deleting, setDeleting] = useState(false);

  const create = async (data) => {
    try {
      const result = await service.create(data);
      toast.success(`${entityName} saved`);
      onSuccess?.();
      return result;
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  const update = async (id, data) => {
    try {
      const result = await service.update(id, data);
      toast.success(`${entityName} saved`);
      onSuccess?.();
      return result;
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  const remove = async (id) => {
    setDeleting(true);
    try {
      await service.delete(id);
      toast.success(`${entityName} deleted`);
      onSuccess?.();
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    } finally {
      setDeleting(false);
    }
  };

  return { create, update, remove, deleting };
}
