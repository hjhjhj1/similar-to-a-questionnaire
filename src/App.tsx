import { useState, useEffect } from 'react';
import { FormBuilderProvider } from './context/FormBuilderContext';
import { DragProvider } from './context/DragContext';
import Header from './components/Header';
import ComponentLibrary from './components/ComponentLibrary';
import FormCanvas from './components/FormCanvas';
import PropertyPanel from './components/PropertyPanel';

function App() {
  const [showLeftPanel, setShowLeftPanel] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <FormBuilderProvider>
      <DragProvider>
        <div className="h-screen flex flex-col bg-white dark:bg-gray-900 overflow-hidden">
          <Header
            showLeftPanel={showLeftPanel}
            showRightPanel={showRightPanel}
            onToggleLeftPanel={() => setShowLeftPanel(!showLeftPanel)}
            onToggleRightPanel={() => setShowRightPanel(!showRightPanel)}
          />

          <div className="flex-1 flex overflow-hidden relative">
            {/* 左侧组件库 - 桌面端始终显示，移动端可切换 */}
            <div
              className={`${
                isMobile
                  ? `fixed inset-y-14 left-0 z-40 transform transition-transform duration-300 ${
                      showLeftPanel ? 'translate-x-0' : '-translate-x-full'
                    }`
                  : 'relative'
              }`}
            >
              <ComponentLibrary />
            </div>

            {/* 中间画布区域 */}
            <FormCanvas />

            {/* 右侧属性面板 - 桌面端始终显示，移动端可切换 */}
            <div
              className={`${
                isMobile
                  ? `fixed inset-y-14 right-0 z-40 transform transition-transform duration-300 ${
                      showRightPanel ? 'translate-x-0' : 'translate-x-full'
                    }`
                  : 'relative'
              }`}
            >
              <PropertyPanel />
            </div>

            {/* 移动端遮罩层 */}
            {isMobile && (showLeftPanel || showRightPanel) && (
              <div
                className="fixed inset-0 bg-black/30 z-30"
                onClick={() => {
                  setShowLeftPanel(false);
                  setShowRightPanel(false);
                }}
              />
            )}
          </div>
        </div>
      </DragProvider>
    </FormBuilderProvider>
  );
}

export default App;
