import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';
import axios from 'axios';



// Individual Video Component to handle its own intersection observer logic
const VideoReel = ({ item }) => {
    const videoRef = React.useRef(null);

    useEffect(() => {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.8 // Play when at least 80% is visible
        };

        const handlePlay = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    videoRef.current?.play();
                } else {
                    // Pause and reset video to the beginning when swiped away
                    if (videoRef.current) {
                        videoRef.current.pause();
                        videoRef.current.currentTime = 0;
                    }
                }
            });
        };

        const observer = new IntersectionObserver(handlePlay, options);

        if (videoRef.current) {
            observer.observe(videoRef.current);
        }

        return () => {
            if (videoRef.current) {
                observer.unobserve(videoRef.current);
            }
        };
    }, []);



    return (
        <div className="video-reel">
            <video
                ref={videoRef}
                className="video-player"
                src={item.video || item.url} // Handle live DB 'video' or mock 'url'
                loop
                muted
                playsInline
            />
            <div className="video-overlay">
                <div className="video-content">
                    <p className="video-description" title={item.description}>{item.description}</p>
                    <button
                        className="visit-store-btn"
                        style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
                        onClick={(e) => {
                            e.preventDefault();
                            const partnerId = item.foodPartner || item._id || item.id;
                            if (!partnerId) {
                                alert("Store link is not available right now. Please try again later!");
                                return;
                            }
                            // Using window.location to trigger a full page nav or we can pass navigate down
                            // Since we don't have navigate down here, we use window.location
                            window.location.href = `/food-partner/${partnerId}`;
                        }}
                    >
                        Visit Store
                    </button>
                </div>
            </div>
        </div>
    );
};

const Home = () => {
    const [videos, setVideos] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:3000/api/food', { withCredentials: true })
        .then(response => {
            // The backend returns { message, food: [...] }
            setVideos(response.data.food || response.data.foodItems || []);
        })
        .catch(error => {
            console.error('Error fetching videos:', error);
            if (error.response && error.response.status === 401) {
              navigate('/user/login');
            } else {
              setVideos([]); // Fallback
            }
        });
    }, [navigate]);

    return (
        <div className="home-container">
            {videos.map((item) => (
                <VideoReel key={item._id || item.id} item={item} />
            ))}
        </div>
    );
}

export default Home;