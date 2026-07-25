import { useState, useEffect, useCallback } from 'react';
import { leadService } from '../services/lead.service.js';
import toast from 'react-hot-toast';

export const useLeads = () => {
  const [leads, setLeads] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ page: 1, limit: 10, status: '', search: '' });

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const cleanParams = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '')
      );
      const { leads: data, pagination: pageData } = await leadService.getLeads(cleanParams);
      setLeads(data);
      setPagination(pageData);
    } catch {
      toast.error('Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const updateStatus = async (id, status) => {
    const previous = leads;
    setLeads((curr) => curr.map((l) => (l._id === id ? { ...l, status } : l)));
    try {
      await leadService.updateStatus(id, status);
      toast.success('Status updated');
    } catch {
      setLeads(previous);
      toast.error('Failed to update status');
    }
  };

  const removeLead = async (id) => {
    const previous = leads;
    setLeads((curr) => curr.filter((l) => l._id !== id));
    try {
      await leadService.deleteLead(id);
      toast.success('Lead deleted');
    } catch {
      setLeads(previous);
      toast.error('Failed to delete lead');
    }
  };

  return { leads, pagination, loading, filters, setFilters, updateStatus, removeLead, refetch: fetchLeads };
};
