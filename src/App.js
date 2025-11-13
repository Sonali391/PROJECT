import React, { useState, useEffect } from 'react';
import './App.css';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login1 from './LoginSignUp.js';
import { AuthProvider } from './AuthProvider';
import ExploreMore from './Explore';
import MyProfile from './MyProfile';
import History from './History';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [selectedBookRecommendation, setSelectedBookRecommendation] = useState(null);

  // Simulate preloader timeout
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Book images with info
  const bookCovers = [
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbBhiDuWoPAH2gZIKg5ROjZ2aKuZP9euEtNg&s", title: "Book One", description: "An amazing adventure that takes you across the globe." },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ75RB2nfu99RhXbOxm9VMVv2IvlEj3qoVu5A&s", title: "Book Two", description: "A deep dive into the mysteries of the ocean." },
    { src: "https://i.pinimg.com/474x/f6/7c/ec/f67cec28602aad88b08094cf0624a0e5.jpg", title: "Book Three", description: "A captivating tale of love and loss." },
    { src: "https://i.pinimg.com/474x/b5/f6/bf/b5f6bf68e6278d7a38e5429b6e036a54.jpg", title: "Book Four", description: "A historical epic about an ancient civilization." },
    { src: "https://storysnug.com/wp-content/uploads/9780141365466.jpg", title: "Book Five", description: "A gripping thriller filled with suspense." },
    { src: "https://i.pinimg.com/736x/58/29/8a/58298ad1729a73dc0e1fdb4421f4f8fd.jpg", title: "Book Six", description: "A thought-provoking book on mental health and wellness." },
  ];

  const bookRecommendations = [
    {
      title: "The Silent Patient",
      description: "A psychological thriller that keeps you at the edge of your seat.",
      moreInfo: "This is a gripping mystery about a woman who shoots her husband and then goes silent.",
    },
    {
      title: "Educated",
      description: "A memoir about a woman who grows up in a survivalist family.",
      moreInfo: "A powerful, inspiring story of one woman's struggle to overcome her upbringing and pursue an education.",
    },
    {
      title: "Where the Crawdads Sing",
      description: "A touching mystery wrapped in a coming-of-age story.",
      moreInfo: "A mysterious, poetic novel that explores isolation, love, and nature.",
    },
    {
      title: "The Night Circus",
      description: "A magical tale that blends fantasy and reality.",
      moreInfo: "A fantastical novel about a magical circus that only opens at night and the competition between two magicians.",
    },
  ];

  // Slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    centerMode: true, // This will create some space between images
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  // Handle search bar input
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  // Book recommendations modal info
  const showBookInfo = (book) => {
    setSelectedBookRecommendation(book);
  };

  const closeBookInfo = () => {
    setSelectedBookRecommendation(null);
  };

  return (
    <Router>
      <AuthProvider>
        <div className="App">
          {/* Preloader */}
          {isLoading ? (
            <div className="preloader">
              <video className="preloader-video" autoPlay loop muted>
                <source src="https://preloader_video_url.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ) : (
            <>
              {/* Navbar */}
              <nav className="navbar">
                <div className="logo">PageTurner </div>
                <div className="search-container">
                  <input
                    type="text"
                    placeholder="Search for books..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="search-bar"
                  />
                </div>
                <ul className="nav-links">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/my-profile">My Profile</Link></li>
                  <li><Link to="/login-signup">Login/Sign Up</Link></li>
                  <li><Link to="/history">History</Link></li>
                  <li><Link to="/explore">Explore</Link></li>
                </ul>
              </nav>

              {/* Routes */}
              <Routes>
                <Route path="/login-signup" element={<Login1 />} />
                <Route path="/" element={
                  <>
                    {/* Book Gallery */}
                    <section className="gallery">
                      <h2>Featured Books</h2>
                      <Slider {...sliderSettings}>
                        {bookCovers.map((book, index) => (
                          <div
                            key={index}
                            className="image-container"
                            onClick={() => setSelectedBook(book)} // Set selected book on click
                          >
                            <img
                              src={book.src}
                              alt={`Book ${book.title}`} 
                              className="gallery-image"
                            />
                          </div>
                        ))}
                      </Slider>
                    </section>

                    {/* Book Genres */}
                    <section className="book-genres">
                      <h2>Genres</h2>
                      <div className="genre-list">
                        <div className="genre-item">Fiction</div>
                        <div className="genre-item">Non-fiction</div>
                        <div className="genre-item">Mystery</div>
                        <div className="genre-item">Science Fiction</div>
                        <div className="genre-item">Fantasy</div>
                      </div>
                    </section>

                    {/* Book Recommendations */}
                    <section className="book-recommendations">
                      <h2>Book Recommendations</h2>
                      <div className="recommended-books">
                        {bookRecommendations.map((book, index) => (
                          <div key={index} className="book-card" onClick={() => showBookInfo(book)}>
                            <h3>{book.title}</h3>
                            <p>{book.description}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Footer */}
                    <footer className="footer">
                      <p>&copy; 2024  PageTurner. All rights reserved.</p>
                    </footer>
                  </>
                } />
                <Route path="/explore" element={<ExploreMore />} />
                <Route path="/my-profile" element={<MyProfile />} />
                <Route path="/history" element={<History />} />
              </Routes>
            </>
          )}

          {/* Modal for selected book */}
          {selectedBook && (
            <div className="image-modal" onClick={() => setSelectedBook(null)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <img src={selectedBook.src} alt="Enlarged" className="modal-image" />
                <div className="modal-info">
                  <h3>{selectedBook.title}</h3>
                  <p>{selectedBook.description}</p>
                </div>
              </div>
            </div>
          )}

          {/* Modal for book recommendations info */}
          {selectedBookRecommendation && (
            <div className="info-modal" onClick={closeBookInfo}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h3>{selectedBookRecommendation.title}</h3>
                <p>{selectedBookRecommendation.moreInfo}</p>
              </div>
            </div>
          )}
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
