import { GrWorld } from 'CS559-Framework/GrWorld.js'
import { WorldUI } from 'CS559-Framework/WorldUI.js'
import { main } from './main.js'

export async function startTown(container) {
  const world = await GrWorld.new({
    where: container,
    width: 800,
    height: 600,
    groundplanesize: 20,
  })

  main(world)

  for (const object of world.objects) {
    object.highlighted = ['Pikachu', 'Pidgey-1'].includes(object.name)
  }

  world.ui = new WorldUI(world, -1, container)
  container.querySelector('canvas').setAttribute('aria-label', 'Interactive 3D town')
  container.hidden = false
  world.go()
}
