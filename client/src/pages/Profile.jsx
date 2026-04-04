import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { User, GraduationCap, MapPin, Code, Award, Star } from 'lucide-react';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`/api/users/${id}`);
      setProfileUser(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!profileUser) return <div>Profile not found</div>;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="glass-card p-12 mb-12">
        <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start">
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-neon-blue to-gold-accent flex items-center justify-center text-4xl font-bold mx-auto mb-6">
              {profileUser.profile?.profilePic ? (
                <img src={profileUser.profile.profilePic} alt="Profile" className="rounded-3xl w-full h-full object-cover" />
              ) : (
                profileUser.name.charAt(0)
              )}
            </div>
          </div>
          
          <div className="flex-1 text-center lg:text-left">
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-6">
              <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-neon-blue via-white to-gold-accent bg-clip-text text-transparent">
                {profileUser.name}
              </h1>
              <div className="text-3xl font-bold text-gold-accent">
                {profileUser.hackScore} <span className="text-lg">HackScore</span>
              </div>
            </div>
            
            {profileUser.profile?.bio && (
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">{profileUser.profile.bio}</p>
            )}
            
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto lg:mx-0">
              {profileUser.profile?.college && (
                <div className="glass-card p-6 flex items-center gap-4 hover:neon-glow">
                  <GraduationCap size={32} className="text-gold-accent" />
                  <div>
                    <div className="font-semibold">College</div>
                    <div>{profileUser.profile.college}</div>
                  </div>
                </div>
              )}
              {profileUser.profile?.location && (
                <div className="glass-card p-6 flex items-center gap-4">
                  <MapPin size={32} className="text-neon-blue" />
                  <div>
                    <div className="font-semibold">Location</div>
                    <div>{profileUser.profile.location}</div>
                  </div>
                </div>
              )}
              <div className="glass-card p-6 flex items-center gap-4">
                <div className="text-2xl font-bold text-gold-accent">{profileUser.followers?.length || 0}</div>
                <div>Followers</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills & Stats */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Skills */}
        <div className="glass-card p-8">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Code size={36} className="text-neon-blue" />
            Skills & Interests
          </h2>
          <div className="flex flex-wrap gap-3">
            {[...(profileUser.profile?.skills || []), ...(profileUser.profile?.interests || [])].map((skill, i) => (
              <span key={i} className="px-6 py-3 bg-gradient-to-r from-neon-blue/20 to-gold-accent/20 border border-white/20 rounded-2xl text-lg font-semibold hover:bg-neon-blue/30 transition-all">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="glass-card p-8">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Award size={36} className="text-gold-accent" />
            Achievements
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 glass-card bg-gradient-to-r from-yellow-500/20 to-orange-500/20">
              <div className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center">
                <Star size={24} className="text-black" />
              </div>
              <div>
                <div className="font-bold text-xl">Top 1% Innovator</div>
                <div className="text-gray-400">HackScore 92+</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 glass-card bg-gradient-to-r from-green-500/20 to-emerald-500/20">
              <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-sm font-bold">5x</div>
              <div>
                <div className="font-bold text-xl">Team Leader</div>
                <div className="text-gray-400">Built 5 successful teams</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {currentUser?._id === id && (
        <div className="glass-card p-8 mt-12 text-center">
          <h3 className="text-2xl font-bold mb-4">👋 This is your profile!</h3>
          <p className="text-gray-400 mb-6">Share this link: hackidea.com/profile/{id}</p>
          <button className="btn-gold px-12 py-4 text-lg">
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;

