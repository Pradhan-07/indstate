import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, MapPin, Building, Home, Bed, ShieldCheck
} from 'lucide-react';
import { INDIAN_STATES, UNION_TERRITORIES } from '../../data/indianStatesAndCities';
import AnimatedCounter from '../common/AnimatedCounter';
import TextReveal from '../common/TextReveal';

export default function HeroSearch() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('Buy');
  const [selectedState, setSelectedState] = useState('Maharashtra');
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [selectedLocality, setSelectedLocality] = useState('');
  const [bhk, setBhk] = useState('');

  const allRegions = [...INDIAN_STATES, ...UNION_TERRITORIES];
  const currentStateObj = allRegions.find(r => r.name === selectedState);
  const citiesList = currentStateObj?.cities || [];
  const currentCityObj = citiesList.find(c => c.name === selectedCity);
  const localitiesList = currentCityObj?.localities || [];

  const smoothEase = [0.22, 1, 0.36, 1];

  const handleStateChange = (e) => {
    const newState = e.target.value;
    setSelectedState(newState);
    const newRegion = allRegions.find(r => r.name === newState);
    if (newRegion && newRegion.cities.length > 0) {
      setSelectedCity(newRegion.cities[0].name);
      setSelectedLocality('');
    } else {
      setSelectedCity('');
      setSelectedLocality('');
    }
  };

  const handleCityChange = (e) => {
    const newCity = e.target.value;
    setSelectedCity(newCity);
    setSelectedLocality('');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (activeTab) params.append('purpose', activeTab);
    if (selectedState) params.append('state', selectedState);
    if (selectedCity) params.append('city', selectedCity);
    if (selectedLocality) params.append('locality', selectedLocality);
    if (bhk) params.append('bhk', bhk);

    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="hero-section" style={{ position: 'relative' }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-content">
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: smoothEase, delay: 0.08 }}
          >
            <ShieldCheck size={15} color="var(--brass)" />
            <span>India's Most Trusted RERA Property Portal</span>
          </motion.div>

          <TextReveal
            text="Discover Your Place To Live in India"
            className="hero-title"
            tag="h1"
            delay={0.14}
            stagger={0.04}
            style={{ color: 'var(--white)', justifyContent: 'center' }}
          />

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: smoothEase, delay: 0.3 }}
          >
            Search certified homes, luxury villas & plots across all 28 Indian States & 8 Union Territories
          </motion.p>

          <motion.div
            className="hero-search-box"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: smoothEase, delay: 0.36 }}
          >
            {/* Search Tabs */}
            <div className="hero-search-tabs">
              {[
                { id: 'Buy', label: 'Buy Properties' },
                { id: 'Rent', label: 'Rent' },
                { id: 'PG-Co-living', label: 'PG & Co-Living' },
                { id: 'Commercial', label: 'Commercial' },
                { id: 'Plots', label: 'Plots / Land' }
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`search-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Cascading Filter Fields */}
            <form onSubmit={handleSearch} className="hero-search-fields">
              <div className="search-field-group">
                <label className="search-field-label">1. Select State / UT</label>
                <div className="search-input-wrap">
                  <MapPin size={16} color="var(--navy)" />
                  <select
                    value={selectedState}
                    onChange={handleStateChange}
                    className="search-select"
                  >
                    <optgroup label="All 28 Indian States">
                      {INDIAN_STATES.map(s => (
                        <option key={s.code} value={s.name}>{s.name}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Union Territories">
                      {UNION_TERRITORIES.map(u => (
                        <option key={u.code} value={u.name}>{u.name}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>

              <div className="search-field-group">
                <label className="search-field-label">2. City</label>
                <div className="search-input-wrap">
                  <Building size={16} color="var(--navy)" />
                  <select
                    value={selectedCity}
                    onChange={handleCityChange}
                    className="search-select"
                  >
                    <option value="">All Cities in {selectedState}</option>
                    {citiesList.map(c => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="search-field-group">
                <label className="search-field-label">3. Locality</label>
                <div className="search-input-wrap">
                  <Home size={16} color="var(--navy)" />
                  <select
                    value={selectedLocality}
                    onChange={e => setSelectedLocality(e.target.value)}
                    className="search-select"
                  >
                    <option value="">All Localities</option>
                    {localitiesList.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="search-field-group">
                <label className="search-field-label">4. BHK & Type</label>
                <div className="search-input-wrap">
                  <Bed size={16} color="var(--navy)" />
                  <select
                    value={bhk}
                    onChange={e => setBhk(e.target.value)}
                    className="search-select"
                  >
                    <option value="">Any BHK</option>
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                    <option value="5">5+ BHK</option>
                  </select>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    height: '42px',
                    padding: '0 22px'
                  }}
                >
                  <span className="icon-nudge"><Search size={17} color="var(--white)" /></span>
                  <span>Search</span>
                </button>
              </div>
            </form>
          </motion.div>

          {/* Hero Trust Metrics */}
          <motion.div
            className="hero-stats-bar"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: smoothEase, delay: 0.45 }}
          >
            <div className="hero-stat-item">
              <span className="hero-stat-number">
                <AnimatedCounter target={28} suffix=" + 8" />
              </span>
              <span className="hero-stat-label">States & UTs Covered</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-number">
                <AnimatedCounter target={100} suffix="%" />
              </span>
              <span className="hero-stat-label">RERA Verified Projects</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-number">
                <AnimatedCounter target={14500} prefix="₹" suffix=" Cr+" />
              </span>
              <span className="hero-stat-label">Properties Transacted</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-number">4.9 / 5</span>
              <span className="hero-stat-label">Customer Trust Score</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
