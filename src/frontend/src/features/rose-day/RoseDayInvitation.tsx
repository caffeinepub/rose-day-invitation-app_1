import { useState, useCallback } from 'react';
import { SceneId, SceneState } from './types';
import { Scene1Opening } from './scenes/Scene1Opening';
import { Scene2FirstClick } from './scenes/Scene2FirstClick';
import { Scene4Apology } from './scenes/Scene4Apology';
import { Scene5FinalSurprise } from './scenes/Scene5FinalSurprise';
import { RosePetalTransitionOverlay } from './components/RosePetalTransitionOverlay';

export function RoseDayInvitation() {
  const [sceneState, setSceneState] = useState<SceneState>({
    currentScene: 'scene1',
    isTransitioning: false,
    userGestureOccurred: false,
  });

  const transitionToScene = useCallback((nextScene: SceneId) => {
    setSceneState(prev => ({ ...prev, isTransitioning: true, userGestureOccurred: true }));
    
    setTimeout(() => {
      setSceneState(prev => ({
        ...prev,
        currentScene: nextScene,
        isTransitioning: false,
      }));
    }, 1200);
  }, []);

  const handleScene1Complete = useCallback(() => {
    transitionToScene('scene2');
  }, [transitionToScene]);

  const handleScene2Complete = useCallback(() => {
    transitionToScene('scene4');
  }, [transitionToScene]);

  const handleScene4Complete = useCallback(() => {
    transitionToScene('scene5');
  }, [transitionToScene]);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {sceneState.currentScene === 'scene1' && (
        <Scene1Opening onComplete={handleScene1Complete} />
      )}
      
      {sceneState.currentScene === 'scene2' && (
        <Scene2FirstClick onComplete={handleScene2Complete} />
      )}
      
      {sceneState.currentScene === 'scene4' && (
        <Scene4Apology onComplete={handleScene4Complete} />
      )}
      
      {sceneState.currentScene === 'scene5' && (
        <Scene5FinalSurprise userGestureOccurred={sceneState.userGestureOccurred} />
      )}

      <RosePetalTransitionOverlay isActive={sceneState.isTransitioning} />
    </div>
  );
}
