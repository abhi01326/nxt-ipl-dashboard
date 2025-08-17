// Write your code here
import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {teamData} = props
  const {name, teamImageUrl, id} = teamData
  return (
    <li className="teams-list-item">
      <Link to={`/team-matches/${id}`}>
        <img src={teamImageUrl} alt={name} className="team-card-image" />
        <p>{name}</p>
      </Link>
    </li>
  )
}

export default TeamCard
