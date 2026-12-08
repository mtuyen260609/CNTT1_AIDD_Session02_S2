/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const counts = {};

  for (const task of tasks) {
    if (task.done === true || typeof task.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(task.due)) continue;

    const [year, month, day] = task.due.split('-').map(Number);
    const dueDate = new Date(year, month - 1, day);
    if (dueDate.getFullYear() !== year || dueDate.getMonth() !== month - 1 || dueDate.getDate() !== day || task.due >= today) continue;

    const assignee = typeof task.assignee === 'string' && task.assignee.trim()
      ? task.assignee.trim()
      : 'Chưa giao';
    counts[assignee] = (counts[assignee] || 0) + 1;
  }

  return counts;
}
module.exports = { countOverdueByAssignee };
