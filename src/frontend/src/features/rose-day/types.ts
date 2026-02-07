export type SceneId = 'scene1' | 'scene2' | 'scene3' | 'scene4' | 'scene5';

export interface SceneState {
  currentScene: SceneId;
  isTransitioning: boolean;
  userGestureOccurred: boolean;
}
