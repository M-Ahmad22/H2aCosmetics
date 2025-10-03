// import React from "react";

// const AdminFeature = () => {
//   return <div className="p-6">admin features</div>;
// };

// export default AdminFeature;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Button } from "@/components/ui/button"; // Adjust this import based on your UI library
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table"; // Adjust according to your setup
// import { Input } from "@/components/ui/input"; // Adjust based on your UI library

// const AdminFeature = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [newRole, setNewRole] = useState("");

//   // Fetch users
//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const response = await axios.get("/api/users"); // Replace with your API endpoint
//         setUsers(response.data);
//       } catch (err) {
//         setError("Failed to fetch users");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   // Handle role change
//   const handleRoleChange = async (userId) => {
//     try {
//       await axios.put(`/api/users/${userId}/role`, { role: newRole });
//       setUsers((prevUsers) =>
//         prevUsers.map((user) =>
//           user.id === userId ? { ...user, role: newRole } : user
//         )
//       );
//       setSelectedUser(null);
//       setNewRole("");
//     } catch (err) {
//       setError("Failed to update role");
//     }
//   };

//   if (loading) return <div className="p-6">Loading...</div>;
//   if (error) return <div className="p-6 text-red-500">{error}</div>;

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">User Management</h1>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>User ID</TableHead>
//             <TableHead>Username</TableHead>
//             <TableHead>Role</TableHead>
//             <TableHead>Action</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {users.map((user) => (
//             <TableRow key={user.id}>
//               <TableCell>{user.id}</TableCell>
//               <TableCell>{user.username}</TableCell>
//               <TableCell>{user.role}</TableCell>
//               <TableCell>
//                 {selectedUser === user.id ? (
//                   <div className="flex items-center">
//                     <Input
//                       type="text"
//                       value={newRole}
//                       onChange={(e) => setNewRole(e.target.value)}
//                       placeholder="New role"
//                       className="mr-2"
//                     />
//                     <Button
//                       onClick={() => handleRoleChange(user.id)}
//                       variant="primary"
//                     >
//                       Update
//                     </Button>
//                   </div>
//                 ) : (
//                   <Button
//                     onClick={() => setSelectedUser(user.id)}
//                     variant="secondary"
//                   >
//                     Change Role
//                   </Button>
//                 )}
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   );
// };

// export default AdminFeature;
import React, { useEffect, useState } from "react";
import { fetchUsers, updateUserRole } from "../../api/Api"; // Import your API functions
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";

const AdminFeature = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const usersData = await fetchUsers();
        console.log(usersData); // Check the structure here
        setUsers(usersData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const handleRoleChange = async (userId) => {
    try {
      const updatedUser = await updateUserRole(userId, newRole);
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === updatedUser.id ? updatedUser : user
        )
      );
      setSelectedUser(null);
      setNewRole("");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">User Management</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User ID</TableHead>
            <TableHead>Username</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.isArray(users) && users.length > 0 ? (
            users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.userName}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  {selectedUser === user.id ? (
                    <div className="flex items-center">
                      <Input
                        type="text"
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        placeholder="New role"
                        className="mr-2"
                      />
                      <Button onClick={() => handleRoleChange(user.id)}>
                        Update
                      </Button>
                    </div>
                  ) : (
                    <Button onClick={() => setSelectedUser(user.id)}>
                      Change Role
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan="4">No users found</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminFeature;
