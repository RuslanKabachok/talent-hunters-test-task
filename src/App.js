import { useState, useEffect } from 'react';
import RoleSwitcher from './components/RoleSwitcher';
import RequestForm from './components/RequestForm';
import RequestList from './components/RequestList';
import ManagerView from './components/ManagerView';
import './App.css';

function App() {
  const [role, setRole] = useState('user');
  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem('requests');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('requests', JSON.stringify(requests));
  }, [requests]);

  function addRequest(title, description) {
    const newRequest = {
      id: Date.now(),
      title,
      description,
      status: 'new',
      createdAt: new Date().toLocaleDateString('uk-UA'),
    };
    setRequests([...requests, newRequest]);
  }

  function updateStatus(id) {
    setRequests(requests.map(request => {
      if (request.id !== id) return request;

      const next = {
        'new': 'in progress',
        'in progress': 'done',
      };

      return { ...request, status: next[request.status] || request.status };
    }));
  }

  return (
    <div className="app">
      <RoleSwitcher role={role} onRoleChange={setRole} />

      {role === 'user' && (
        <>
          <RequestForm onAdd={addRequest} />
          <RequestList requests={requests} />
        </>
      )}

      {role === 'manager' && (
        <ManagerView requests={requests} onUpdateStatus={updateStatus} />
      )}
    </div>
  );
}

export default App;