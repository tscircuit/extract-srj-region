const EPSILON = 1e-9

export const pointIsInsidePolygon = (
  point: { x: number; y: number },
  polygon: readonly { x: number; y: number }[],
): boolean => {
  let previous = polygon.at(-1)
  if (!previous) return false
  let inside = false
  for (const current of polygon) {
    const edgeDx = current.x - previous.x
    const edgeDy = current.y - previous.y
    const squaredLength = edgeDx * edgeDx + edgeDy * edgeDy
    if (squaredLength <= EPSILON * EPSILON) {
      const pointDx = point.x - previous.x
      const pointDy = point.y - previous.y
      if (pointDx * pointDx + pointDy * pointDy <= EPSILON * EPSILON) {
        return true
      }
      previous = current
      continue
    }

    const edgeLength = Math.sqrt(squaredLength)
    const cross =
      (point.y - previous.y) * edgeDx - (point.x - previous.x) * edgeDy
    const dot =
      (point.x - previous.x) * edgeDx + (point.y - previous.y) * edgeDy
    if (
      Math.abs(cross) <= EPSILON * edgeLength &&
      dot >= -EPSILON * edgeLength &&
      dot <= squaredLength + EPSILON * edgeLength
    ) {
      return true
    }

    const crossesRay =
      current.y > point.y !== previous.y > point.y &&
      point.x <
        ((previous.x - current.x) * (point.y - current.y)) /
          (previous.y - current.y) +
          current.x
    if (crossesRay) inside = !inside
    previous = current
  }
  return inside
}
