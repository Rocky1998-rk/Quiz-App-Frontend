import { useEffect, useState, useContext } from "react";
import API from "../utils/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { AuthContext } from "../context/AuthContext";

export default function Results() {
  const [results, setResults] = useState([]);
  const { user } = useContext(AuthContext); // user info from context
  const [loading, setLoading] = useState(true); // loading state

  useEffect(() => {
    const fetchResults = async () => {
      if (!user) return; // user null check
      try {
        let res;
        if (user.role === "admin") {
          // Admin: fetch all results
          res = await API.get("/results");
        } else {
          // Normal user: fetch only their results
          res = await API.get("/results/myResults");
        }
        setResults(res.data);
      } catch (err) {
        console.error("Failed to fetch results", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [user]);

    const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#a855f7"]; 

  if (loading || !user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-700">Loading...</p>
      </div>
    );
  }

  return (
    <div
      className="p-6 min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://plus.unsplash.com/premium_photo-1719337677850-d61692fbbff8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      <h2 className="text-3xl font-bold mb-6 text-center text-white drop-shadow-lg">
        {user.role === "admin" ? "All Users Quiz Results" : "My Quiz Results"}
      </h2>

      {results.length === 0 ? (
        <p className="text-center text-white">No results found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((r) => {
            const percentage = ((r.score / r.total) * 100).toFixed(2);
            const data = [
                     { name: "Correct", value: r.correct },
                     { name: "Incorrect", value: r.incorrect },
                     { name: "Attempted", value: r.attempted },
                     { name: "Skipped", value: r.skipped },
                    ];

            return (
              <div
                key={r._id}
                className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-5 shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <h3 className="text-xl font-semibold mb-3 text-center text-white drop-shadow">
                  {r.quiz.title}
                </h3>

                {user.role === "admin" && (
                  <p className="text-sm text-gray-200 text-center mb-2">
                    User Name: <span className="font-bold">{r.user.name}</span>
                  </p>
                )}



                <div className="h-48 flex justify-center">
                 <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                 <Pie data={data} cx="50%" cy="50%" outerRadius={70} label dataKey="value">
                 {data.map((entry, index) => (
                 <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/> ))}
                 </Pie>
                  <Tooltip />
                  <Legend />
                  </PieChart>
                  </ResponsiveContainer>
                </div>


              <div className="mt-4 text-sm text-white space-y-2 drop-shadow flex flex-wrap gap-1">
              <p className="text-green-400">✅ Correct: <span className="font-bold">{r.correct}</span></p>
              <p className="text-red-500">❌ Incorrect: <span className="font-bold">{r.incorrect}</span></p>
              <p className="text-blue-400"> ✍️ Attempted: <span className="font-bold">{r.attempted}</span></p>
              <p className="text-violet-300">⏭️ Skipped: <span className="font-bold">{r.skipped}</span></p>
              <p className="text-orange-400">📌 Total Questions: <span className="font-bold">{r.total}</span></p>
              <p className="text-yellow-400">🏆 Score: <span className="font-bold">{r.score}</span></p>
              <p>📊 Percentage:{" "}
               <span className={`font-bold ${ percentage >= 40 ? "text-green-600" : "text-red-600"}`}>
               {percentage}%
               </span>
               </p>
              <p>🎯 Status:{" "}
               {percentage >= 40 ? (
               <span className="text-green-600 font-bold">Pass ✅</span>
    ) : (
      <span className="text-red-600 font-bold">Fail ❌</span>
    )}
  </p>

  <p className="text-gray-300 text-xs">
    🕒 {new Date(r.createdAt).toLocaleString()}
  </p>
</div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
