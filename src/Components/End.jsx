import React from 'react';
import './end.css';


const End = () => {
    return (
        <div className='stars'>
            <div className='line1'>
                <span></span>
            </div>
            <div className='end'>
                <p>
                    MoodGPT is an AI chat platform that uses
                    various AI models to create personality-based conversations.
                    Not affiliated with <span className="center-text">or endorsed by OpenAI.</span>
                </p>
                <div className='buttons'>
                <button>Terms</button>
                <button >Privacy</button>
                <button >Disclaimer</button>
                </div>
            </div>

        </div>
    );
};
export default End;
