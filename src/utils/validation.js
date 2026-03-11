export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address';
  if (!password) errors.password = 'Password is required';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
  return errors;
};

export const validateDPR = ({ projectId, date, weather, workDescription, workerCount }) => {
  const errors = {};
  if (!projectId) errors.projectId = 'Please select a project';
  if (!date) errors.date = 'Date is required';
  else {
    const selected = new Date(date);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (selected > today) errors.date = 'Date cannot be in the future';
  }
  if (!weather) errors.weather = 'Please select weather conditions';
  if (!workDescription.trim()) errors.workDescription = 'Work description is required';
  else if (workDescription.trim().length < 20) errors.workDescription = 'Description must be at least 20 characters';
  else if (workDescription.trim().length > 1000) errors.workDescription = 'Description cannot exceed 1000 characters';
  if (!workerCount) errors.workerCount = 'Worker count is required';
  else if (isNaN(workerCount) || +workerCount < 1) errors.workerCount = 'Must be at least 1 worker';
  else if (+workerCount > 9999) errors.workerCount = 'Value seems too high — double check';
  return errors;
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};
