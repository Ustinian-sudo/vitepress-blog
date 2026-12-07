interface Post {
	frontMatter: {
		date?: string
		title?: string
		tags?: string[]
		description?: string
	}
	regularPath: string
}

interface NavData {
	title: string
	children: NavLink[]
}

interface NavLink {
	icon?: string | { svg: string }
	title: string
	desc?: string
	link: string
}

interface NavHeader {
	level: number
	link?: string
	title?: string
}
