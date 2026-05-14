import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { getAuth } from 'firebase/auth';
import { DocumentData } from 'firebase/firestore';
import LoginPage from './pages/LoginPage';

const HomePage = lazy(() => import('./pages/HomePage'));
const AddMemberPage = lazy(() => import('./pages/NewComponents/AddMemberPage'));
const AddMovementScreenPage = lazy(
  () => import('./pages/NewComponents/AddMovementScreen')
);
const EditMovementScreen = lazy(
  () => import('./pages/NewComponents/EditMovementScreen')
);
const ViewHistoryPage = lazy(() => import('./pages/NewComponents/ViewHistory'));
const EditMemberInfo = lazy(() => import('./pages/NewComponents/EditMemberInfo'));

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<DocumentData | null>(null);
  const navigate = useNavigate();
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setIsLoggedIn(true);
        setUser(user);
      } else {
        setIsLoggedIn(false);
        setUser(null);
        navigate('/');
      }
    });
    return unsubscribe;
  }, [auth, navigate]);

  return (
    <div>
      {isLoggedIn ? (
        <Suspense
          fallback={
            <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
          }
        >
          <Routes>
            <Route
              path="/"
              element={<LoginPage onLogin={() => setIsLoggedIn(true)} />}
            />
            <Route path="/home" element={<HomePage userData={user} />} />
            <Route
              path="/add-member"
              element={
                <AddMemberPage onAddMember={(member) => console.log(member)} />
              }
            />
            <Route
              path="/member/:id/add-movement-screen"
              element={<AddMovementScreenPage />}
            />
            <Route
              path="/member/:memberId/edit-movement-screen/"
              element={<EditMovementScreen />}
            />
            <Route
              path="member/:memberId/view-history/"
              element={<ViewHistoryPage />}
            />
            <Route
              path="/member/:memberId/edit-info"
              element={<EditMemberInfo />}
            />
            {/* 
          <Route path="/add-client" element={<AddClientPage onAddClient={(client) => console.log(client)} />} />
          <Route path="/client/:id/add-program" element={<AddProgramPage onAddTrainingProgram={(trainingProgram) => console.log(trainingProgram)} />} /> */}
            {/* <Route
            path="/client/:clientId/programs"
            element={<ViewProgramsPage />}
          />
          <Route
            path="/client/:clientId/edit-program/:programId"
            element={<EditProgramPage />}
          /> */}
          </Routes>
        </Suspense>
      ) : (
        <Suspense
          fallback={
            <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
          }
        >
          <Routes>
            <Route
              path="/"
              element={<LoginPage onLogin={() => setIsLoggedIn(true)} />}
            />
          </Routes>
        </Suspense>
      )}
    </div>
  );
}

export default App;
