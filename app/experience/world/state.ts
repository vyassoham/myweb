/**
 * Tiny module-level bridge between the HTML HUD and the WebGL scene.
 * Values are intentionally mutable and read inside useFrame to avoid
 * re-rendering the 3D tree on every pointer or key event.
 */
export const exploreInput = {
  forward: 0,
  right: 0,
  lookX: 0,
  lookY: 0,
  joystickX: 0,
  joystickY: 0,
  active: false,
};

export const projectFocus = {
  id: null as string | null,
};

export function setExploreActive(active: boolean) {
  exploreInput.active = active;
  exploreInput.forward = 0;
  exploreInput.right = 0;
  exploreInput.lookX = 0;
  exploreInput.lookY = 0;
  exploreInput.joystickX = 0;
  exploreInput.joystickY = 0;
}

export function setProjectFocus(id: string | null) {
  projectFocus.id = id;
}
