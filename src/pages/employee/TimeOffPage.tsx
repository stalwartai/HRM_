import { useState, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Calendar, Plus, X, Upload, FileText, Paperclip } from 'lucide-react';
import { formatDate } from '../../utils/dateUtils';

export default function TimeOffPage() {
  const { currentUser } = useAuth();
  const { getLeaveRequestsByUser, applyLeave } = useData();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ 
    leaveType: 'Paid' as 'Paid' | 'Sick' | 'Unpaid', 
    startDate: '', 
    endDate: '', 
    reason: '' 
  });
  const [attachment, setAttachment] = useState<string | null>(null);
  const [attachmentName, setAttachmentName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const leaveRequests = currentUser ? getLeaveRequestsByUser(currentUser.id) : [];
  const balances = currentUser?.leaveBalances;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      
      setAttachmentName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        setAttachment(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAttachment = () => {
    setAttachment(null);
    setAttachmentName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    // Validate attachment for sick leave
    if (form.leaveType === 'Sick' && !attachment) {
      alert('Please attach a medical certificate for sick leave');
      return;
    }
    
    const days = Math.ceil((new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    applyLeave({ 
      userId: currentUser.id, 
      leaveType: form.leaveType, 
      startDate: form.startDate, 
      endDate: form.endDate, 
      totalDays: days, 
      reason: form.reason,
      attachment: attachment || undefined,
      attachmentName: attachmentName || undefined
    });
    
    setShowModal(false);
    setForm({ leaveType: 'Paid', startDate: '', endDate: '', reason: '' });
    setAttachment(null);
    setAttachmentName('');
  };

  const resetModal = () => {
    setShowModal(false);
    setForm({ leaveType: 'Paid', startDate: '', endDate: '', reason: '' });
    setAttachment(null);
    setAttachmentName('');
  };

  return (
    <div className="timeoff-page">
      <header className="page-header">
        <h1>Time Off</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={18} /> Apply Leave</button>
      </header>

      <div className="balance-grid">
        <div className="balance-card card"><Calendar size={24} className="text-primary" /><div><span className="balance-value">{(balances?.paid.total || 0) - (balances?.paid.used || 0)}</span><span className="balance-label">Paid Leave</span></div></div>
        <div className="balance-card card"><Calendar size={24} className="text-success" /><div><span className="balance-value">{(balances?.sick.total || 0) - (balances?.sick.used || 0)}</span><span className="balance-label">Sick Leave</span></div></div>
        <div className="balance-card card"><Calendar size={24} className="text-info" /><div><span className="balance-value">{balances?.compensatory.available || 0}</span><span className="balance-label">Compensatory</span></div></div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Leave History</h3></div>
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Request ID</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Status</th><th>Attachment</th><th>Applied On</th></tr></thead>
            <tbody>
              {leaveRequests.map(lr => (
                <tr key={lr.id}>
                  <td>{lr.requestId}</td>
                  <td>{lr.leaveType}</td>
                  <td>{formatDate(lr.startDate)}</td>
                  <td>{formatDate(lr.endDate)}</td>
                  <td>{lr.totalDays}</td>
                  <td><span className={`badge badge-${lr.status === 'Approved' ? 'success' : lr.status === 'Pending' ? 'warning' : 'error'}`}>{lr.status}</span></td>
                  <td>
                    {lr.attachment ? (
                      <a href={lr.attachment} download={lr.attachmentName} className="attachment-link">
                        <Paperclip size={14} /> {lr.attachmentName || 'Document'}
                      </a>
                    ) : '-'}
                  </td>
                  <td>{formatDate(lr.appliedOn)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={resetModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3 className="modal-title">Apply for Leave</h3><button className="modal-close" onClick={resetModal}><X size={20} /></button></div>
            <form onSubmit={handleApply}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Leave Type</label>
                  <select className="form-input" value={form.leaveType} onChange={e => setForm({...form, leaveType: e.target.value as any})}>
                    <option value="Paid">Paid Leave</option>
                    <option value="Sick">Sick Leave</option>
                    <option value="Unpaid">Unpaid Leave</option>
                  </select>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">From Date</label>
                    <input type="date" className="form-input" value={form.startDate} onChange={e => setForm({...form, startDate: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">To Date</label>
                    <input type="date" className="form-input" value={form.endDate} onChange={e => setForm({...form, endDate: e.target.value})} required />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Reason</label>
                  <textarea className="form-input" rows={3} value={form.reason} onChange={e => setForm({...form, reason: e.target.value})} required></textarea>
                </div>
                
                {/* File Upload for Sick Leave */}
                {form.leaveType === 'Sick' && (
                  <div className="form-group">
                    <label className="form-label">
                      Medical Certificate <span className="required">*</span>
                    </label>
                    <p className="form-hint">Please upload a medical certificate for sick leave requests</p>
                    
                    {!attachment ? (
                      <div className="file-upload-area" onClick={() => fileInputRef.current?.click()}>
                        <Upload size={24} />
                        <span>Click to upload or drag and drop</span>
                        <span className="file-hint">PDF, JPG, PNG (max 5MB)</span>
                        <input 
                          ref={fileInputRef}
                          type="file" 
                          accept=".pdf,.jpg,.jpeg,.png" 
                          onChange={handleFileChange}
                          style={{ display: 'none' }}
                        />
                      </div>
                    ) : (
                      <div className="file-preview">
                        <FileText size={20} />
                        <span className="file-name">{attachmentName}</span>
                        <button type="button" className="file-remove" onClick={removeAttachment}>
                          <X size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={resetModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .timeoff-page{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .balance-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--spacing-4)}
        .balance-card{display:flex;align-items:center;gap:var(--spacing-4);padding:var(--spacing-6)}
        .text-primary{color:var(--primary-600)}
        .text-success{color:var(--success-600)}
        .text-info{color:var(--info-600)}
        .balance-value{display:block;font-size:var(--font-size-2xl);font-weight:700}
        .balance-label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .form-row{display:grid;grid-template-columns:1fr 1fr;gap:var(--spacing-4)}
        .required{color:var(--error-500)}
        .form-hint{font-size:var(--font-size-sm);color:var(--gray-500);margin-bottom:var(--spacing-2)}
        
        .file-upload-area{border:2px dashed var(--gray-300);border-radius:var(--radius-lg);padding:var(--spacing-6);text-align:center;cursor:pointer;transition:all 0.2s;display:flex;flex-direction:column;align-items:center;gap:var(--spacing-2)}
        .file-upload-area:hover{border-color:var(--primary-400);background:var(--primary-50)}
        .file-upload-area svg{color:var(--gray-400)}
        .file-hint{font-size:var(--font-size-xs);color:var(--gray-400)}
        
        .file-preview{display:flex;align-items:center;gap:var(--spacing-3);padding:var(--spacing-3);background:var(--gray-50);border-radius:var(--radius-md);border:1px solid var(--gray-200)}
        .file-preview svg{color:var(--primary-600)}
        .file-name{flex:1;font-size:var(--font-size-sm);color:var(--gray-700)}
        .file-remove{background:none;border:none;cursor:pointer;padding:var(--spacing-1);border-radius:var(--radius-sm);color:var(--gray-400)}
        .file-remove:hover{background:var(--error-50);color:var(--error-600)}
        
        .attachment-link{display:inline-flex;align-items:center;gap:var(--spacing-1);color:var(--primary-600);font-size:var(--font-size-sm);text-decoration:none}
        .attachment-link:hover{text-decoration:underline}
        
        @media(max-width:768px){.balance-grid{grid-template-columns:1fr}.form-row{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
