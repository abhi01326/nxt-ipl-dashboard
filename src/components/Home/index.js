// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TeamCard from '../TeamCard'

class Home extends Component {
  state = {iplteamsData: [], isLoading: true}

  componentDidMount() {
    this.getIPLData()
  }

  getIPLData = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const teamsData = data.teams
    const fData = teamsData.map(item => ({
      name: item.name,
      id: item.id,
      teamImageUrl: item.team_image_url,
    }))
    this.setState({iplteamsData: fData, isLoading: false})
  }

  renderTeams = () => {
    const {iplteamsData} = this.state
    return (
      <div className="card-contianer">
        <div className="head-section">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="logo"
          />
          <h1>IPL DashBoard</h1>
        </div>
        <ul className="teams-list-container">
          {iplteamsData.map(item => (
            <TeamCard key={item.id} teamData={item} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state
    return (
      <div className="bg-container">
        {isLoading ? (
          <div testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          this.renderTeams()
        )}
      </div>
    )
  }
}

export default Home
