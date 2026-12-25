import { Component } from 'react'

// Si la 3D échoue (WebGL absent, modèle injoignable), l'image reste à sa place.
export default class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
