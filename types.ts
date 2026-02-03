import { Vector3 } from 'three';

export interface CameraPosition {
  id: string;
  position: [number, number, number];
  label: string;
}

export const PREDEFINED_VIEWS: CameraPosition[] = [
  { id: 'view-1', position: [0, 0, 10], label: 'Front' },
  { id: 'view-2', position: [7.07, 0, 7.07], label: 'Front-Right' },
  { id: 'view-3', position: [10, 0, 0], label: 'Right' },
  { id: 'view-4', position: [7.07, 0, -7.07], label: 'Back-Right' },
  { id: 'view-5', position: [0, 0, -10], label: 'Back' },
  { id: 'view-6', position: [-7.07, 0, -7.07], label: 'Back-Left' },
  { id: 'view-7', position: [-10, 0, 0], label: 'Left' },
  { id: 'view-8', position: [-7.07, 0, 7.07], label: 'Front-Left' },
];

export const MINI_VIEWS: CameraPosition[] = [
  { id: 'mini-top', position: [0, 10, 0], label: 'Top' },
  { id: 'mini-front', position: [0, 0, 10], label: 'Front' },
  { id: 'mini-right', position: [10, 0, 0], label: 'Right' },
  { id: 'mini-iso', position: [6, 6, 6], label: 'Iso' },
];
