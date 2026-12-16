
import { useEffect, useState } from 'react';
import {
  getAdminMessages,
  updateAdminMessageStatus,
  replyAdminMessage,
  deleteAdminMessage,
} from '../services/api';
import './admin.css';

const STATUSES = ['New', 'Read', 'Replied', 'Archived', 'Spam'];

const getStatusLabel = (status) =>
  status === 'New' ? 'Unread' : status;

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');

  // Reply states
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [replyError, setReplyError] = useState('');
  const [replySuccess, setReplySuccess] = useState('');

  // Delete state
  const [deletingMessage, setDeletingMessage] = useState(false);

  const loadMessages = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getAdminMessages({
        page,
        limit: 10,
        ...(status ? { status } : {}),
        ...(search ? { search } : {}),
      });

      setMessages(response.data || []);
      setPagination(
        response.pagination || {
          page: 1,
          limit: 10,
          total: 0,
        }
      );
    } catch (err) {
      setError(err.message || 'Could not load messages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [page, status, search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    setError('');

    try {
      await updateAdminMessageStatus(id, newStatus);

      setSelectedMessage((current) =>
        current?.messageId === id
          ? { ...current, status: newStatus }
          : current
      );

      await loadMessages();
    } catch (err) {
      setError(err.message || 'Could not update message status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleOpenMessage = async (message) => {
    setSelectedMessage(message);
    setReplyText('');
    setReplyError('');
    setReplySuccess('');

    if (message.status === 'New') {
      setUpdatingId(message.messageId);
      setError('');

      try {
        await updateAdminMessageStatus(message.messageId, 'Read');

        setSelectedMessage((current) =>
          current?.messageId === message.messageId
            ? { ...current, status: 'Read' }
            : current
        );

        await loadMessages();
      } catch (err) {
        setError(err.message || 'Could not mark message as read.');
      } finally {
        setUpdatingId(null);
      }
    }
  };

  // Send reply to client
  const handleSendReply = async (e) => {
    e.preventDefault();

    if (!selectedMessage || !replyText.trim()) {
      setReplyError('Please write a reply before sending.');
      return;
    }

    if (replyText.trim().length < 2) {
      setReplyError('Reply must contain at least 2 characters.');
      return;
    }

    setSendingReply(true);
    setReplyError('');
    setReplySuccess('');

    try {
      await replyAdminMessage(
        selectedMessage.messageId,
        replyText.trim()
      );

      setSelectedMessage((current) =>
        current
          ? { ...current, status: 'Replied' }
          : current
      );

      setReplyText('');
      setReplySuccess(
        `Reply successfully sent to ${selectedMessage.email}.`
      );

      await loadMessages();
    } catch (err) {
      setReplyError(
        err.message || 'Could not send reply. Please try again.'
      );
    } finally {
      setSendingReply(false);
    }
  };

  // Delete message permanently
  const handleDeleteMessage = async () => {
    if (!selectedMessage || deletingMessage) return;

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the message from ${selectedMessage.fullName}?`
    );

    if (!confirmed) return;

    setDeletingMessage(true);
    setError('');

    try {
      await deleteAdminMessage(selectedMessage.messageId);

      setSelectedMessage(null);
      setReplyText('');
      setReplyError('');
      setReplySuccess('');

      await loadMessages();
    } catch (err) {
      setError(err.message || 'Could not delete message.');
    } finally {
      setDeletingMessage(false);
    }
  };

  const totalPages = Math.max(
    1,
    Math.ceil(pagination.total / pagination.limit)
  );

  const formatDate = (value) => {
    if (!value) return 'Not available';

    const date = new Date(value);

    return Number.isNaN(date.getTime())
      ? 'Not available'
      : date.toLocaleString();
  };

  const toggleReadStatus = () => {
    if (!selectedMessage) return;

    const newStatus =
      selectedMessage.status === 'New' ? 'Read' : 'New';

    handleStatusChange(selectedMessage.messageId, newStatus);
  };

  const closeMessage = () => {
    if (sendingReply || deletingMessage) return;

    setSelectedMessage(null);
    setReplyText('');
    setReplyError('');
    setReplySuccess('');
  };

  return (
    <div className="admin-messages">
      <div className="admin-messages-header">
        <div>
          <p>COMMUNICATION</p>
          <h1>Contact Messages</h1>
          <span>{pagination.total} total messages received</span>
        </div>
      </div>

      <div className="admin-message-toolbar">
        <form onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search name, email or subject..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        <select
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value);
          }}
        >
          <option value="">All statuses</option>

          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {getStatusLabel(item)}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="admin-message-error" role="alert">
          {error}
        </div>
      )}

      <div className="admin-message-table-wrap">
        {loading ? (
          <p className="admin-message-empty">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="admin-message-empty">No messages found.</p>
        ) : (
          <table className="admin-message-table">
            <thead>
              <tr>
                <th>Sender</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {messages.map((message) => (
                <tr key={message.messageId}>
                  <td>
                    <strong>{message.fullName}</strong>
                    <small>{message.email}</small>
                  </td>

                  <td>{message.subject || 'No subject'}</td>

                  <td>{formatDate(message.createdAt)}</td>

                  <td>
                    <span
                      className={`message-status status-${message.status?.toLowerCase()}`}
                    >
                      {getStatusLabel(message.status)}
                    </span>
                  </td>

                  <td>
                    <button
                      className="message-view-button"
                      onClick={() => handleOpenMessage(message)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="admin-message-pagination">
        <button
          disabled={page <= 1 || loading}
          onClick={() => setPage((current) => current - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page >= totalPages || loading}
          onClick={() => setPage((current) => current + 1)}
        >
          Next
        </button>
      </div>

      {selectedMessage && (
        <div className="admin-message-overlay">
          <div className="admin-message-modal">
            <button
              className="admin-message-close"
              onClick={closeMessage}
              disabled={sendingReply || deletingMessage}
              aria-label="Close message"
            >
              &times;
            </button>

            <p>MESSAGE DETAILS</p>
            <h2>{selectedMessage.subject || 'No subject'}</h2>

            <div className="admin-message-details">
              <strong>From:</strong>
              <span>{selectedMessage.fullName}</span>

              <strong>Email:</strong>
              <span>{selectedMessage.email}</span>

              <strong>Received:</strong>
              <span>{formatDate(selectedMessage.createdAt)}</span>

              <strong>Message:</strong>
              <p>{selectedMessage.message}</p>
            </div>

            <div className="admin-message-status-actions">
              <label htmlFor="message-status">
                Update message status
              </label>

              <select
                id="message-status"
                value={selectedMessage.status}
                disabled={updatingId === selectedMessage.messageId}
                onChange={(e) =>
                  handleStatusChange(
                    selectedMessage.messageId,
                    e.target.value
                  )
                }
              >
                {STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {getStatusLabel(item)}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="message-read-toggle"
                disabled={updatingId === selectedMessage.messageId}
                onClick={toggleReadStatus}
              >
                {updatingId === selectedMessage.messageId
                  ? 'Updating...'
                  : selectedMessage.status === 'New'
                    ? 'Mark as Read'
                    : 'Mark as Unread'}
              </button>
            </div>

            {/* Delete Message */}
            <div className="admin-message-delete-actions">
              <button
                type="button"
                className="admin-message-delete-button"
                onClick={handleDeleteMessage}
                disabled={deletingMessage || sendingReply}
              >
                {deletingMessage
                  ? 'Deleting Message...'
                  : 'Delete Message'}
              </button>
            </div>

            {/* Reply to Client */}
            <div className="admin-message-reply">
              <h3>Reply to Client</h3>

              <p className="admin-message-reply-hint">
                Your reply will be sent to {selectedMessage.email} through Gmail.
              </p>

              {replySuccess && (
                <div className="admin-reply-success" role="status">
                  {replySuccess}
                </div>
              )}

              {replyError && (
                <div className="admin-message-error" role="alert">
                  {replyError}
                </div>
              )}

              <form onSubmit={handleSendReply}>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write your reply to the client..."
                  rows={6}
                  maxLength={5000}
                  disabled={sendingReply || deletingMessage}
                  required
                />

                <div className="admin-reply-footer">
                  <small>
                    {replyText.length}/5000 characters
                  </small>

                  <button
                    type="submit"
                    className="admin-reply-send-button"
                    disabled={
                      sendingReply ||
                      deletingMessage ||
                      !replyText.trim()
                    }
                  >
                    {sendingReply ? 'Sending Reply...' : 'Send Reply'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
