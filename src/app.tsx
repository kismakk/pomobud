import './index.css'; // import css

import * as React from "react";
import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById('root') as HTMLElement);

root.render(
    <React.StrictMode>
        <h1>Time to start tracking!</h1>
        <p>Welcome to Pomobud, your personal time tracking app.</p>
    </React.StrictMode>
);