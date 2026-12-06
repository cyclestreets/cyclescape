import { Controller } from '@hotwired/stimulus'

export default class extends Controller {
  static targets = ['collisions', 'photos']

  connect () {
    window.leafletMapInit() // the ui controller may not have built the map yet
    const layers = [
      {
        map: $("span:contains('Collisions')").prev(),
        checkbox: this.collisionsTarget
      },
      {
        map: $("span:contains('Photos')").prev(),
        checkbox: this.photosTarget
      }
    ]

    layers.forEach(({ map, checkbox }) => {
      if (map && checkbox) {
        this.setupMapCheckboxPair(map, checkbox)
      }
    })
  }

  setupMapCheckboxPair (map, checkbox) {
    map.change(function () {
      checkbox.checked = this.checked
    })

    checkbox.addEventListener('change', () => {
      map.click()
    })
  }
}
