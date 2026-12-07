import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const out = 'dist/.well-known/agent-skills'
const entries = readdirSync('skills', { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .sort((a, b) => a.name.localeCompare(b.name))
  .map(({ name }) => {
    const source = readFileSync(join('skills', name, 'SKILL.md'))
    const frontmatter = source.toString('utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)?.[1]
    const skillName = frontmatter?.match(/^name: (.+)$/m)?.[1].trim()
    const description = frontmatter?.match(/^description: (.+)$/m)?.[1].trim()
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64 ||
        skillName !== name || !description || description.length > 1024) {
      throw new Error(`Invalid Agent Skill frontmatter for ${name}`)
    }

    const directory = join(out, name)
    mkdirSync(directory, { recursive: true })
    writeFileSync(join(directory, 'SKILL.md'), source)
    return {
      name,
      type: 'skill-md',
      description,
      url: `/.well-known/agent-skills/${name}/SKILL.md`,
      digest: `sha256:${createHash('sha256').update(source).digest('hex')}`,
    }
  })

if (entries.length === 0) throw new Error('No Agent Skills found')
const index = { $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json', skills: entries }
writeFileSync(join(out, 'index.json'), `${JSON.stringify(index, null, 2)}\n`)
