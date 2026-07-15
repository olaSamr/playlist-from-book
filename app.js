/**
 * app.js - the brains behind Playlist From a Book
 *
 * handles pre-built example playlists for popular books (no API key needed)
 * and optional Claude API integration for custom books.
 * all the playlist data lives here too - keeping it simple with no backend.
 */

// ---- PRE-BUILT PLAYLISTS ----
// curated by hand (well, by taste). each track has a reason tied to the book.

const EXAMPLE_PLAYLISTS = {
    "The Great Gatsby": {
        title: "The Great Gatsby",
        subtitle: "Jazz age decadence, green lights, and the weight of impossible dreams",
        tracks: [
            {
                title: "Young and Beautiful",
                artist: "Lana Del Rey",
                reason: "The desperate, glamorous longing Gatsby feels for Daisy - will she still love him when the shine fades?"
            },
            {
                title: "A Little Party Never Killed Nobody",
                artist: "Fergie, Q-Tip & GoonRock",
                reason: "Those lavish West Egg parties, champagne towers and strangers dancing - the excess Gatsby uses as a beacon."
            },
            {
                title: "Rhapsody in Blue",
                artist: "George Gershwin",
                reason: "The sound of 1920s New York itself - brash, yearning, chaotic, beautiful. The city that frames everything."
            },
            {
                title: "Video Games",
                artist: "Lana Del Rey",
                reason: "That melancholy devotion, loving someone who's playing a different game entirely. Very Gatsby-watching-Daisy energy."
            },
            {
                title: "Back to Black",
                artist: "Amy Winehouse",
                reason: "When the dream collapses - Gatsby's world unraveling, the party ending, love turning to ash."
            },
            {
                title: "Empire State of Mind",
                artist: "Jay-Z ft. Alicia Keys",
                reason: "The intoxicating promise of reinvention in New York. Gatsby came from nothing and built an empire on hope."
            },
            {
                title: "Flapper Girl",
                artist: "The Lumineers",
                reason: "Daisy and Jordan, glittering and careless, drifting through rooms and breaking things they never notice."
            },
            {
                title: "Everybody Wants to Rule the World",
                artist: "Tears for Fears",
                reason: "The American Dream's seductive lie - that if you just want it badly enough, the world will bend for you."
            }
        ]
    },

    "1984": {
        title: "1984",
        subtitle: "Surveillance, rebellion, and the crushing weight of a world that won't let you think",
        tracks: [
            {
                title: "Everybody Wants to Rule the World",
                artist: "Tears for Fears",
                reason: "Written literally about Orwellian control. The song's unease beneath its polish mirrors the Party's smiling tyranny."
            },
            {
                title: "Radioactive",
                artist: "Imagine Dragons",
                reason: "Waking up to a new age, breathing in chemicals - Winston's world of poisoned air and revolutionary sparks."
            },
            {
                title: "Mad World",
                artist: "Gary Jules",
                reason: "The hollow routine of Oceania's citizens going through motions, no one acknowledging the madness they live in."
            },
            {
                title: "Uprising",
                artist: "Muse",
                reason: "The proles, the underground, the hope that someone somewhere will rise. The Brotherhood, real or imagined."
            },
            {
                title: "Every Breath You Take",
                artist: "The Police",
                reason: "Big Brother is watching. Always. The telescreen never sleeps. A love song that's actually about surveillance - perfect."
            },
            {
                title: "Running Up That Hill",
                artist: "Kate Bush",
                reason: "Winston and Julia's desperate deal with fate - if only they could swap places with the powerful, escape the trap."
            },
            {
                title: "Paranoid Android",
                artist: "Radiohead",
                reason: "The fractured psyche of living under constant observation. Thom Yorke channels Winston's unraveling mind perfectly."
            },
            {
                title: "Testify",
                artist: "Rage Against the Machine",
                reason: "The fury of recognizing propaganda for what it is. 'Who controls the past controls the future' set to power chords."
            }
        ]
    },

    "Pride and Prejudice": {
        title: "Pride and Prejudice",
        subtitle: "Witty banter, slow-burn longing, and love that grows between the lines",
        tracks: [
            {
                title: "Love Story",
                artist: "Taylor Swift",
                reason: "The obvious pick, but it earns it - the will-they-won't-they, families disapproving, choosing each other anyway."
            },
            {
                title: "Halo",
                artist: "Beyonce",
                reason: "That moment Elizabeth finally sees Darcy clearly - the walls come down, and suddenly he's golden."
            },
            {
                title: "You Belong With Me",
                artist: "Taylor Swift",
                reason: "Darcy watching Elizabeth be courted by Wickham, knowing he's wrong for her, unable to say it right."
            },
            {
                title: "Unwritten",
                artist: "Natasha Bedingfield",
                reason: "Elizabeth's independent spirit - she'll write her own story, thank you very much, no matter what society expects."
            },
            {
                title: "The Way I Am",
                artist: "Ingrid Michaelson",
                reason: "Quiet, tender domesticity. The Gardiners, Jane and Bingley, the warm love that doesn't need to perform."
            },
            {
                title: "Mr. Brightside",
                artist: "The Killers",
                reason: "Darcy at the Netherfield ball, jealous, spiraling, trying to keep it together. 'It started out with a kiss' - or a dance."
            },
            {
                title: "Cruel Summer",
                artist: "Taylor Swift",
                reason: "The Hunsford proposal - feelings boiling over at the worst possible time, pride making everything come out wrong."
            },
            {
                title: "At Last",
                artist: "Etta James",
                reason: "When Elizabeth finally accepts Darcy and the whole book exhales. The long wait is over."
            }
        ]
    },

    "The Hobbit": {
        title: "The Hobbit",
        subtitle: "An unexpected journey from the comfort of home into dragon-fire and wonder",
        tracks: [
            {
                title: "The Misty Mountains Cold",
                artist: "The Dwarf Cast",
                reason: "I mean, it's literally from the book. The dwarves' deep voices around Bilbo's fire, singing of lost gold."
            },
            {
                title: "Ramble On",
                artist: "Led Zeppelin",
                reason: "Tolkien-inspired lyrics about leaving home for adventure. Plant literally references Gollum and Mordor. Peak hobbit energy."
            },
            {
                title: "I'm Gonna Be (500 Miles)",
                artist: "The Proclaimers",
                reason: "The sheer stubbornness of walking across Middle-earth. Bilbo's reluctant but determined feet on the road."
            },
            {
                title: "The Battle of Evermore",
                artist: "Led Zeppelin",
                reason: "Dark riders, ring wraiths, the weight of ancient evil stirring. Tolkien's shadow reaching out from the mountain."
            },
            {
                title: "Don't Stop Me Now",
                artist: "Queen",
                reason: "Bilbo escaping the goblins, outwitting Gollum, finding his courage - 'I'm a shooting star leaping through the sky.'"
            },
            {
                title: "Gold",
                artist: "Spandau Ballet",
                reason: "Smaug's hoard. Mountains of treasure. The sickness it brings. 'Always believe in your soul' - or don't, ask Thorin."
            },
            {
                title: "Home",
                artist: "Edward Sharpe & The Magnetic Zeros",
                reason: "That final chapter - Bilbo returning to Bag End, richer in experience, poorer in respectability. Home is where the hearth is."
            },
            {
                title: "Into the West",
                artist: "Annie Lennox",
                reason: "The bittersweet end of adventure. Friends lost, world saved, and a quiet hobbit back in his garden."
            }
        ]
    },

    "Norwegian Wood": {
        title: "Norwegian Wood",
        subtitle: "Memory, loss, and the quiet ache of youth fading like a song you can't quite remember",
        tracks: [
            {
                title: "Norwegian Wood (This Bird Has Flown)",
                artist: "The Beatles",
                reason: "Murakami named the book after this song. The wistful, slightly detached nostalgia is the novel's entire emotional register."
            },
            {
                title: "Creep",
                artist: "Radiohead",
                reason: "Toru's alienation from the world around him - never quite fitting in, always watching from a remove."
            },
            {
                title: "Fade Into You",
                artist: "Mazzy Star",
                reason: "The dreamy, melancholic pull between Toru and Naoko - love that's more like drowning than swimming."
            },
            {
                title: "Between the Bars",
                artist: "Elliott Smith",
                reason: "The intimacy of shared damage. Whispered comfort that might not be enough. Naoko's fragility in every quiet note."
            },
            {
                title: "Waltz #2",
                artist: "Elliott Smith",
                reason: "Murakami's prose has this same quality - beautiful sadness, ordinary life rendered in devastating minor keys."
            },
            {
                title: "Pictures of You",
                artist: "The Cure",
                reason: "Memory as the primary landscape. Toru reconstructing the past, holding onto images that slip further away each year."
            },
            {
                title: "Here Comes the Sun",
                artist: "The Beatles",
                reason: "Midori's warmth breaking through - she's life insisting on itself, sunlight after months of grey."
            },
            {
                title: "No Surprises",
                artist: "Radiohead",
                reason: "The desire for a quiet, simple life amid chaos. The beautiful numbness Toru wraps around himself like armor."
            }
        ]
    }
};

// ---- DOM REFS ----
// grab everything we need up front

const bookInput = document.getElementById('book-input');
const generateBtn = document.getElementById('generate-btn');
const settingsToggle = document.getElementById('settings-toggle');
const settingsPanel = document.getElementById('settings-panel');
const apiKeyInput = document.getElementById('api-key-input');
const toggleKeyVisibility = document.getElementById('toggle-key-visibility');
const saveKeyBtn = document.getElementById('save-key-btn');
const clearKeyBtn = document.getElementById('clear-key-btn');
const keyStatus = document.getElementById('key-status');
const loadingSection = document.getElementById('loading-section');
const resultsSection = document.getElementById('results-section');
const playlistTitle = document.getElementById('playlist-title');
const playlistSubtitle = document.getElementById('playlist-subtitle');
const playlistContainer = document.getElementById('playlist-container');

// ---- INIT ----

function init() {
    // load saved API key if we have one
    const savedKey = localStorage.getItem('claude_api_key');
    if (savedKey) {
        apiKeyInput.value = savedKey;
        showKeyStatus('Key loaded from storage', 'success');
    }

    // wire up event listeners
    generateBtn.addEventListener('click', handleGenerate);
    settingsToggle.addEventListener('click', toggleSettings);
    saveKeyBtn.addEventListener('click', saveApiKey);
    clearKeyBtn.addEventListener('click', clearApiKey);
    toggleKeyVisibility.addEventListener('click', toggleKeyVis);

    // quick pick buttons
    document.querySelectorAll('.pick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const book = btn.dataset.book;
            bookInput.value = book;
            handleGenerate();
        });
    });

    // enter key in textarea (shift+enter for newline)
    bookInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleGenerate();
        }
    });
}

// ---- CORE LOGIC ----

async function handleGenerate() {
    const input = bookInput.value.trim();
    if (!input) {
        bookInput.focus();
        return;
    }

    // check if this matches a pre-built example (case-insensitive, flexible matching)
    const exampleKey = findExampleMatch(input);

    if (exampleKey) {
        // we have a pre-built playlist, show it immediately
        renderPlaylist(EXAMPLE_PLAYLISTS[exampleKey]);
    } else {
        // need to call Claude API
        const apiKey = localStorage.getItem('claude_api_key');
        if (!apiKey) {
            showSettingsWithMessage('Add your Claude API key to generate playlists for custom books.');
            return;
        }
        await generateWithAPI(input, apiKey);
    }
}

/**
 * fuzzy-ish matching for pre-built examples.
 * handles partial matches, "the" prefix differences, etc.
 */
function findExampleMatch(input) {
    const normalized = input.toLowerCase().trim();

    // direct match first
    for (const key of Object.keys(EXAMPLE_PLAYLISTS)) {
        if (key.toLowerCase() === normalized) return key;
    }

    // partial/contains match (for when someone types "gatsby" or "hobbit")
    for (const key of Object.keys(EXAMPLE_PLAYLISTS)) {
        const keyLower = key.toLowerCase();
        if (keyLower.includes(normalized) || normalized.includes(keyLower)) {
            return key;
        }
    }

    // keyword matching for common shortened versions
    const keywords = {
        "gatsby": "The Great Gatsby",
        "orwell": "1984",
        "nineteen eighty": "1984",
        "prejudice": "Pride and Prejudice",
        "darcy": "Pride and Prejudice",
        "elizabeth bennet": "Pride and Prejudice",
        "hobbit": "The Hobbit",
        "bilbo": "The Hobbit",
        "tolkien": "The Hobbit",
        "murakami": "Norwegian Wood",
        "toru": "Norwegian Wood",
        "naoko": "Norwegian Wood"
    };

    for (const [keyword, book] of Object.entries(keywords)) {
        if (normalized.includes(keyword)) return book;
    }

    return null;
}

/**
 * calls the Claude API to generate a playlist for a custom book.
 * uses the messages API with a carefully crafted prompt.
 */
async function generateWithAPI(input, apiKey) {
    showLoading(true);
    hideResults();

    const prompt = `You are a music curator with deep knowledge of both literature and music. Given a book title or excerpt, create a playlist of 8 songs that match the book's vibe, themes, characters, and mood.

For the book/excerpt: "${input}"

Return a JSON object (no markdown, just raw JSON) with this structure:
{
    "title": "Book Title",
    "subtitle": "A one-line poetic description of the playlist's mood (under 100 chars)",
    "tracks": [
        {
            "title": "Song Title",
            "artist": "Artist Name",
            "reason": "1-2 sentences explaining why this song matches the book. Be specific about which character, scene, or theme it connects to."
        }
    ]
}

Rules:
- Pick 8 songs total
- Mix genres and decades - don't stick to one era
- Be specific in your reasons - reference actual characters, scenes, or themes
- Include at least one unexpected/non-obvious pick
- Songs should be real, well-known tracks that people can actually find on Spotify`;

    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
                'anthropic-dangerous-direct-browser-access': 'true'
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1500,
                messages: [
                    { role: 'user', content: prompt }
                ]
            })
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error?.message || `API returned ${response.status}`);
        }

        const data = await response.json();
        const text = data.content[0].text;

        // parse the JSON response - Claude sometimes wraps in code blocks
        const jsonStr = text.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
        const playlist = JSON.parse(jsonStr);

        renderPlaylist(playlist);
    } catch (err) {
        showLoading(false);
        console.error('API error:', err);
        showError(err.message);
    }
}

// ---- RENDERING ----

function renderPlaylist(playlist) {
    showLoading(false);

    playlistTitle.textContent = `Playlist: ${playlist.title}`;
    playlistSubtitle.textContent = playlist.subtitle;

    playlistContainer.innerHTML = '';

    playlist.tracks.forEach((track, index) => {
        const card = createTrackCard(track, index + 1);
        playlistContainer.appendChild(card);
    });

    resultsSection.classList.remove('hidden');

    // smooth scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function createTrackCard(track, number) {
    const card = document.createElement('div');
    card.className = 'track-card';

    // build the spotify search URL
    const spotifyQuery = encodeURIComponent(`${track.title} ${track.artist}`);
    const spotifyUrl = `https://open.spotify.com/search/${spotifyQuery}`;

    card.innerHTML = `
        <div class="track-number">${number}</div>
        <div class="track-info">
            <div class="track-title">${escapeHtml(track.title)}</div>
            <div class="track-artist">${escapeHtml(track.artist)}</div>
            <div class="track-reason">${escapeHtml(track.reason)}</div>
            <a href="${spotifyUrl}" target="_blank" rel="noopener" class="track-spotify-link">
                <svg class="spotify-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
                Find on Spotify
            </a>
        </div>
    `;

    return card;
}

// ---- SETTINGS ----

function toggleSettings() {
    settingsPanel.classList.toggle('hidden');
}

function showSettingsWithMessage(msg) {
    settingsPanel.classList.remove('hidden');
    showKeyStatus(msg, 'error');
    settingsPanel.scrollIntoView({ behavior: 'smooth' });
}

function saveApiKey() {
    const key = apiKeyInput.value.trim();
    if (!key) {
        showKeyStatus('Please enter a key', 'error');
        return;
    }
    // basic validation - claude keys start with sk-ant
    if (!key.startsWith('sk-ant')) {
        showKeyStatus('Key should start with sk-ant...', 'error');
        return;
    }
    localStorage.setItem('claude_api_key', key);
    showKeyStatus('Key saved! You can now generate playlists for any book.', 'success');
}

function clearApiKey() {
    localStorage.removeItem('claude_api_key');
    apiKeyInput.value = '';
    showKeyStatus('Key cleared', 'success');
}

function toggleKeyVis() {
    const input = apiKeyInput;
    input.type = input.type === 'password' ? 'text' : 'password';
}

function showKeyStatus(msg, type) {
    keyStatus.textContent = msg;
    keyStatus.className = `key-status ${type}`;
}

// ---- UI HELPERS ----

function showLoading(show) {
    if (show) {
        loadingSection.classList.remove('hidden');
        generateBtn.disabled = true;
    } else {
        loadingSection.classList.add('hidden');
        generateBtn.disabled = false;
    }
}

function hideResults() {
    resultsSection.classList.add('hidden');
}

function showError(message) {
    // re-use results section to show error state
    resultsSection.classList.remove('hidden');
    playlistTitle.textContent = 'Something went wrong';
    playlistSubtitle.textContent = message;
    playlistContainer.innerHTML = `
        <div class="track-card" style="text-align: center; padding: 2rem;">
            <p style="color: var(--color-text-muted);">
                Make sure your API key is valid and try again.
                Or try one of the pre-built examples above!
            </p>
        </div>
    `;
}

/**
 * basic XSS prevention for user-provided text.
 * not that we're expecting attacks from our own playlist data,
 * but good habits etc.
 */
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ---- BOOT ----
init();
