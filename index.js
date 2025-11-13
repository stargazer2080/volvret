const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

/**
 * Generate a simple reply for demo purposes.
 * - preserves previous behavior and messages used by tests
 * @param {string} message
 * @returns {string}
 */
function generateReply(message) {
	if (!message || typeof message !== 'string') {
		return "I didn't get that — send me a message.";
	}

	const m = message.trim().toLowerCase();
	if (m === 'hi' || m === 'hello' || m === 'hey') {
		return 'Hello! How can I help you today?';
	}
	if (m.includes('help')) {
		return 'Sure — tell me what you need help with.';
	}
	if (m.includes('time')) {
		return `Server time is ${new Date().toLocaleString()}`;
	}
	if (m.includes('name')) {
		return 'I am bot — your lightweight demo chatbot.';
	}

	return `You said: "${message}". Try asking for help or saying "time" or "name".`;
}

app.post('/api/chat', (req, res) => {
	try {
		const { message } = req.body || {};
		const reply = generateReply(message);
		return res.json({ reply });
	} catch (err) {
		// keep interface stable for clients/tests
		return res.status(500).json({ error: 'Internal server error' });
	}
});

// health
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

if (require.main === module) {
	app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = { app, generateReply };
