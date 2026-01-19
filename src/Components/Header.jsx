import React from 'react';
import './header.css';
const Header = () => {
    return(
        <div className='arrange'>
            <div className='grid2'>
                <div className='emotion angry2'>
                    <div className='face2'>😠</div>
                </div>
                <div className='emotion happy2'>
                    <div className='face2'>😊</div>
                </div>
                <div className='emotion sad2'>
                    <div className='face2'>😢</div>
                </div>
                <div className='emotion cute2'>
                    <div className='face2'> 😍</div>
                </div>
                <div className='tail2'>
                </div>
            </div>
         <h2 className='design'>MoodGPT</h2>
         <div className='text'>
         <h1 className='chat1'>Chat with AI in different moods and personalities </h1>
           <h1 className='chat2'>personalities </h1>
         <h4 className='vibe'>Choose your vibe . Get advice , jokes , insights , or encouragement.</h4>
         <h3 className='choose'>Choose Your AI Personality</h3>
         </div>
         

        </div>
    );
};

export default Header;