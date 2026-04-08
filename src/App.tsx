/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import CommandCenter from './components/CommandCenter';
import AgentLogs from './components/AgentLogs';
import RiskAnalysis from './components/RiskAnalysis';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<CommandCenter />} />
        <Route path="logs" element={<AgentLogs />} />
        <Route path="risk" element={<RiskAnalysis />} />
        {/* Fallback for other routes */}
        <Route path="*" element={
          <div className="flex items-center justify-center h-full text-on-surface-variant font-mono text-sm">
            [MODULE OFFLINE]
          </div>
        } />
      </Route>
    </Routes>
  );
}
