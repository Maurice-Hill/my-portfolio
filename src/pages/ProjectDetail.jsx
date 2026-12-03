import { useParams } from 'react-router'

function ProjectDetail() {
  const { projectId } = useParams()

  return (
    <div>
      <h1>{projectId}</h1>
    </div>
  )
}
