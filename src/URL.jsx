import React, { useState } from "react";

const API_URL = "Enter Api";

function URLShortener() {
    const [inputUrl, setInputUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [error, setError] = useState("");

    const handleShorten =  (e) => {
        e.preventDefault();
        setError("");
        setShortUrl("");
       
        try {
            const response =  fetch(`${API_URL}${encodeURIComponent(inputUrl)}`);
            const data =  response.json();
            if (data.ok) {
                setShortUrl(data.result.full_short_link);
            } else {
                setError("Failed to shorten URL.");
            }
        } catch (err) {
            setError("An error occurred. Please try again.");
        }
    };

    return (
        <div className="container">
            <h2>URL Shortener</h2>
            <form onSubmit={handleShorten}>
                <input
                    type="url"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    placeholder="Enter URL"
                    className="search-bar"
                    
                />
                <button type="submit" className="clickme">
                    Shorten
                </button>
            </form>
            {error && <p>{error}</p>}
            {shortUrl && (
                <p>
                    Shortened URL:{" "}
                    <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                        {shortUrl}
                    </a>
                </p>
            )}
        </div>
    );
}

export default URLShortener;