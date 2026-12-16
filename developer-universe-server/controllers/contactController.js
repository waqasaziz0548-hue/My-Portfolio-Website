
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok, parsePage } from '../utils/response.js';
import * as service from '../services/contactService.js';
import { audit } from '../middleware/audit.js';

export const submit = asyncHandler(async (req, res) => {
    await service.submit(req.body);
    ok(res, null, 'Thank you! Your message has been sent.', 201);
});

export const list = asyncHandler(async (req, res) => {
    const page = parsePage(req.query);
    const { items, total } = await service.list(req.query, page);

    ok(res, items, 'Messages retrieved successfully', 200, {
        page: page.page,
        limit: page.limit,
        total,
    });
});

export const get = asyncHandler(async (req, res) =>
    ok(res, await service.get(req.params.id), 'Message retrieved successfully')
);

export const setStatus = asyncHandler(async (req, res) => {
    const m = await service.setStatus(req.params.id, req.body.status);

    audit(req, 'STATUS', 'Message', req.params.id, req.body.status);

    ok(res, m, 'Message status updated successfully');
});

export const reply = asyncHandler(async (req, res) => {
    const m = await service.replyToMessage(
        req.params.id,
        req.body.reply
    );

    audit(req, 'REPLY', 'Message', req.params.id, 'Email reply sent');

    ok(res, m, 'Reply sent successfully');
});

export const remove = asyncHandler(async (req, res) => {
    await service.remove(req.params.id);

    audit(req, 'DELETE', 'Message', req.params.id);

    ok(res, null, 'Message deleted successfully');
});
