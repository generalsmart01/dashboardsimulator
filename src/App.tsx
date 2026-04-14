import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "@/components/AppLayout";
import ComponentPlaygroundPage from "@/pages/ComponentPlaygroundPage";
import DataModelsPage from "@/pages/DataModelsPage";
import NetworkSimulatorPage from "@/pages/NetworkSimulatorPage";
import OverviewPage from "@/pages/OverviewPage";
import ScenarioBuilderPage from "@/pages/ScenarioBuilderPage";
import SettingsPage from "@/pages/SettingsPage";
import TeamPresetsPage from "@/pages/TeamPresetsPage";
import TestReportsPage from "@/pages/TestReportsPage";
import UserProfilePage from "@/pages/UserProfilePage";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="scenario-builder" element={<ScenarioBuilderPage />} />
        <Route path="data-models" element={<DataModelsPage />} />
        <Route path="component-playground" element={<ComponentPlaygroundPage />} />
        <Route path="network-simulator" element={<NetworkSimulatorPage />} />
        <Route path="test-reports" element={<TestReportsPage />} />
        <Route path="team-presets" element={<TeamPresetsPage />} />
        <Route path="profile" element={<UserProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
