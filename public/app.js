const { useState, useEffect } = React;

function QuoteWallApp() {
    const [quotes, setQuotes] = useState([]);
    const [newQuoteText, setNewQuoteText] = useState('');
    const [newQuoteAuthor, setNewQuoteAuthor] = useState('');
    const API_URL = 'http://localhost:3001/api/quotes';

    const fetchQuotes = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setQuotes(data);
        } catch (error) {
            console.error('Error fetching quotes:', error);
        }
    };

    useEffect(() => {
        fetchQuotes();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newQuoteText.trim()) return;

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: newQuoteText, author: newQuoteAuthor })
            });
            if (response.ok) {
                // For simplicity, re-fetch all quotes after adding one
                setNewQuoteText('');
                setNewQuoteAuthor('');
                fetchQuotes();
            } else {
                console.error('Failed to add quote:', await response.text());
            }
        } catch (error) {
            console.error('Error adding quote:', error);
        }
    };

    return (
        <div className="container">
            <h1>Quote Wall</h1>

            <form onSubmit={handleSubmit} className="quote-form">
                <textarea
                    placeholder="Enter your inspiring quote here..."
                    value={newQuoteText}
                    onChange={(e) => setNewQuoteText(e.target.value)}
                    rows="3"
                    required
                ></textarea>
                <input
                    type="text"
                    placeholder="Author (optional)"
                    value={newQuoteAuthor}
                    onChange={(e) => setNewQuoteAuthor(e.target.value)}
                />
                <button type="submit">Add Quote</button>
            </form>

            <div className="quote-list">
                {quotes.length === 0 ? (
                    <p>No quotes yet. Be the first to add one!</p>
                ) : (
                    quotes.map(quote => (
                        <div key={quote.id} className="quote-item">
                            <p>"{quote.text}"</p>
                            <small>- {quote.author}</small>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

ReactDOM.render(<QuoteWallApp />, document.getElementById('root'));
