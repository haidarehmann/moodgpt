import React from 'react';
import './emoji.css';

const Emoji = () => {
    return (
        <div className='emotion-box'>
            <div className='grid'>
                <div className='emotion angry'>
                    <div className='face'>😠</div>
                </div>
                <div className='emotion happy'>
                    <div className='face'>😊</div>
                </div>
                <div className='emotion sad'>
                    <div className='face'>😢</div>
                </div>
                <div className='emotion cute'>
                    <div className='face'> 😍</div>
                </div>
                <div className='tail'>
                </div>
                <div className='logo-text'>
                    <span>MoodGPT</span>
                </div>
            </div>
            <div className='line'>
                <span></span>
            </div>
            <button className='gpt'>Moods</button>
            <button className='pricing'>Pricing</button>

        </div>
    );
};

export default Emoji;