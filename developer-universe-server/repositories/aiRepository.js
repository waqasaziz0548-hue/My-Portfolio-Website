import { db } from '../config/database.js';
export const findConversation = async (sessionId) => (await db.query('SELECT * FROM dbo.AIConversations WHERE SessionId = @sessionId', { sessionId })).recordset[0];
export const createConversation = async (sessionId, visitor) => (await db.query('INSERT INTO dbo.AIConversations (SessionId, VisitorIdentifier) OUTPUT INSERTED.* VALUES (@sessionId, @visitor)', { sessionId, visitor })).recordset[0];
export const recentMessages = async (conversationId, limit) => (await db.query('SELECT * FROM (SELECT TOP (@limit) * FROM dbo.AIMessages WHERE ConversationId = @conversationId ORDER BY MessageId DESC) t ORDER BY MessageId', { conversationId, limit })).recordset;
export const addExchange = (conversationId, userText, replyText) => db.transaction(async (run) => {
  await run("INSERT INTO dbo.AIMessages (ConversationId, SenderType, MessageContent) VALUES (@c, 'user', @t)", { c: conversationId, t: userText });
  await run("INSERT INTO dbo.AIMessages (ConversationId, SenderType, MessageContent) VALUES (@c, 'assistant', @t)", { c: conversationId, t: replyText });
  await run('UPDATE dbo.AIConversations SET LastActivityAt = SYSUTCDATETIME() WHERE ConversationId = @c', { c: conversationId });
});
export const deleteConversation = async (sessionId) => (await db.query('DELETE FROM dbo.AIConversations WHERE SessionId = @sessionId', { sessionId })).rowsAffected[0] > 0;
export async function stats() {
  const t = (await db.query(`SELECT (SELECT COUNT(*) FROM dbo.AIConversations) AS conversations, (SELECT COUNT(*) FROM dbo.AIMessages) AS messages,
    (SELECT COUNT(*) FROM dbo.AIConversations WHERE CreatedAt >= DATEADD(DAY, -7, SYSUTCDATETIME())) AS conversationsLast7Days,
    (SELECT COUNT(*) FROM dbo.AIMessages WHERE SenderType = 'user' AND CreatedAt >= DATEADD(DAY, -7, SYSUTCDATETIME())) AS questionsLast7Days`)).recordset[0];
  return t;
}
