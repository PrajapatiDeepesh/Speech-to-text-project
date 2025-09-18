// src/components/TranscriptionsList.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function TranscriptionsList() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:4000/api/transcriptions');
      setList(res.data || []);
    } catch (e) {
      console.error(e);
      alert('Failed to fetch transcriptions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
    const iv = setInterval(fetchList, 5000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="p-4 border rounded-lg bg-gray-50">
      <h2 className="text-xl font-semibold text-gray-800">📜 Saved Transcriptions</h2>
      {loading ? (
        <p className="mt-3 text-gray-500">Loading...</p>
      ) : (
        <div className="mt-4 grid gap-4">
          {list.map(item => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="p-4 bg-white rounded-xl shadow hover:shadow-md transition"
            >
              <div className="text-xs text-gray-400">
                {new Date(item.createdAt).toLocaleString()}
              </div>
              <p className="mt-2 text-gray-700 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
          {list.length === 0 && (
            <p className="text-sm text-gray-500">No transcriptions yet</p>
          )}
        </div>
      )}
    </div>
  );
}
