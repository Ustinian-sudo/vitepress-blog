<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import PicInfo from '@/components/Album/PicInfo.vue'
import ZoomIn from '@/components/Album/ZoomIn.vue'

const activeTab = ref<number>(0)
const tabWidths = ref<number[]>([])
const tabOffsets = ref<number[]>([])
const tabs = [
	{ name: '详情', icon: 'icon-tuwenzixun' },
	{ name: 'Exif', icon: 'icon-canshu' },
	{ name: '版权', icon: 'icon-banquan' }
]
const tabRefs = ref<HTMLElement[]>([])
const sliderRef = ref<HTMLElement | null>(null)

const photos = [
	'https://fastly.picsum.photos/id/172/800/500.jpg?hmac=ukroz1OHueoC3JDULheWk3ORRcgrqVdhE1TfcjyD79o',
	'https://picsum.photos/id/1015/800/500',
	'https://picsum.photos/id/1016/800/500',
	'https://picsum.photos/id/1018/800/500',
	'https://picsum.photos/id/1024/800/500',
	'https://picsum.photos/id/1039/800/500',
	'https://picsum.photos/id/1043/800/500',
	'https://picsum.photos/id/1050/800/500',
	'https://picsum.photos/id/1072/800/500',
	'https://picsum.photos/id/1062/800/500',
	'https://picsum.photos/id/1063/800/500',
	'https://picsum.photos/id/1064/800/500',
	'https://picsum.photos/id/1065/800/500',
	'https://picsum.photos/id/1066/800/500',
	'https://picsum.photos/id/1067/800/500',
	'https://picsum.photos/id/1068/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1060/800/500',
	'https://picsum.photos/id/1074/800/500'
]

const currentIndex = ref(0)
const direction = ref<'next' | 'prev'>('next')
const thumbRefs = ref<HTMLElement[]>([])

const currentPhoto = computed(() => photos[currentIndex.value])

const scrollActiveThumb = (index: number) => {
	nextTick(() => {
		thumbRefs.value[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
	})
}

const onThumbWheel = (event: WheelEvent) => {
	const el = event.currentTarget as HTMLElement
	if (el.scrollWidth <= el.clientWidth) return
	event.preventDefault()
	el.scrollLeft += event.deltaY || event.deltaX
}

const selectPhoto = (index: number) => {
	if (index === currentIndex.value) return
	direction.value = index > currentIndex.value ? 'next' : 'prev'
	currentIndex.value = index
	imageMeta.value = { width: 0, height: 0 }
	scrollActiveThumb(index)
}

const switchPhoto = (step: number) => {
	direction.value = step > 0 ? 'next' : 'prev'
	currentIndex.value = (currentIndex.value + step + photos.length) % photos.length
	imageMeta.value = { width: 0, height: 0 }
	scrollActiveThumb(currentIndex.value)
}

const imageMeta = ref({ width: 0, height: 0 })

const handleImageLoad = (event: Event) => {
	const img = event.target as HTMLImageElement
	imageMeta.value = { width: img.naturalWidth, height: img.naturalHeight }
}

const exifInfo = computed(() => [
	{ label: '分辨率', value: imageMeta.value.width ? `${imageMeta.value.width} × ${imageMeta.value.height}` : 'N/A' },
	{ label: '相机型号', value: 'N/A' },
	{ label: '镜头', value: 'N/A' },
	{ label: '光圈', value: 'N/A' },
	{ label: '快门速度', value: 'N/A' },
	{ label: 'ISO', value: 'N/A' },
	{ label: '焦距', value: 'N/A' },
	{ label: '拍摄时间', value: 'N/A' }
])

const copyrightInfo = [
	{ label: '作者', value: 'Ustinian' },
	{ label: '版权声明', value: '© 2024 Ustinian，保留所有权利' },
	{ label: '许可协议', value: 'CC BY-NC-ND 4.0' },
	{ label: '图片来源', value: 'Picsum Photos' }
]

const photoTags = ['风景', '自然', '郴州', '高椅岭', '夏日']

const shootingNote =
	'2024 年夏天，在郴州高椅岭拍摄。等到云层散开，光线落在丹霞山体与水面之间，记录下这一瞬间。'

const calculateTabSizes = () => {
	nextTick(() => {
		tabWidths.value = Array.from(tabRefs.value).map(tab => {
			return tab.offsetWidth
		})
		tabOffsets.value = Array.from(tabRefs.value).map(tab => {
			// if (tab.id === 'Param') {
			// 	return tab.offsetLeft + 8
			// } else if (tab.id === 'Author') {
			// 	return tab.offsetLeft + 16
			// } else {
			return tab.offsetLeft
			// }
		})
	})
}

const isPreviewOpen = ref(false)

const openPreview = () => {
	isPreviewOpen.value = true
}

const closePreview = () => {
	isPreviewOpen.value = false
}

const onKeydown = (event: KeyboardEvent) => {
	if (!isPreviewOpen.value) return
	if (event.key === 'Escape') {
		closePreview()
	} else if (event.key === 'ArrowLeft') {
		switchPhoto(-1)
	} else if (event.key === 'ArrowRight') {
		switchPhoto(1)
	}
}

onMounted(() => {
	calculateTabSizes()
	window.addEventListener('resize', calculateTabSizes)
	window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
	window.removeEventListener('resize', calculateTabSizes)
	window.removeEventListener('keydown', onKeydown)
})

const backgroundStyle = computed(() => ({
	width: `${tabWidths.value[activeTab.value]}px`,
	transform: `translateX(${tabOffsets.value[activeTab.value]}px)`
}))
</script>

<template>
	<div class="album">
		<div class="album-container">
			<div class="left-container">
				<div class="gallery">
					<div class="navl nav" @click="switchPhoto(-1)">
						<span class="icon iconfont icon-zuojiantou1"></span>
					</div>
					<div class="img-area">
						<div class="img-box" @click="openPreview">
							<img :key="currentIndex" :src="currentPhoto" :class="direction" alt="" @load="handleImageLoad" />
						</div>
						<div class="thumb-strip" @wheel="onThumbWheel">
							<button v-for="(photo, index) in photos" :key="index" ref="thumbRefs" type="button"
								:class="['thumb-item', { active: currentIndex === index }]" @click="selectPhoto(index)">
								<img :src="photo" alt="" />
							</button>
						</div>
					</div>
					<div class="navr nav" @click="switchPhoto(1)">
						<span class="icon iconfont icon-youjiantou1"></span>
					</div>
				</div>
			</div>
			<div class="right-container">
				<div class="tablist">
					<div v-for="(btn, index) in tabs" :key="btn.name" :id="btn.name"
						:class="{ 'tab-item': true, active: activeTab === index }" @click="activeTab = index"
						ref="tabRefs">
						<div :class="['iconfont', btn.icon]"></div>
						<div>{{ btn.name }}</div>
					</div>
					<div class="slider" ref="sliderRef" :style="backgroundStyle">
						<div class="tab-background"></div>
					</div>
				</div>
				<div class="tab-content">
					<PicInfo :active-tab="activeTab" :photo-tags="photoTags" :shooting-note="shootingNote"
						:exif-info="exifInfo" :copyright-info="copyrightInfo" />
				</div>
			</div>
		</div>
	</div>
	<ZoomIn :open="isPreviewOpen" :src="currentPhoto" :current="currentIndex + 1" :total="photos.length"
		@close="closePreview" @prev="switchPhoto(-1)" @next="switchPhoto(1)" />
</template>

<style lang="scss" scoped>
.slider {
	position: absolute;
	height: 100%;
	top: 0;
	left: 0;
	transition: transform 0.3s, opacity 0.3s;
	z-index: 0;
	padding: 0.25rem 0;
}

.tab-background {
	height: 100%;
	opacity: 1;
	border-radius: 8px;
	background-color: #181818;
}

.img-box img {
	display: block;
	max-width: 100%;
	height: auto;
	animation: photo-in-next 0.35s ease;
}

.img-box img.prev {
	animation-name: photo-in-prev;
}

@keyframes photo-in-next {
	from {
		opacity: 0;
		transform: translateX(40px) scale(0.98);
	}

	to {
		opacity: 1;
		transform: translateX(0) scale(1);
	}
}

@keyframes photo-in-prev {
	from {
		opacity: 0;
		transform: translateX(-40px) scale(0.98);
	}

	to {
		opacity: 1;
		transform: translateX(0) scale(1);
	}
}

.img-area {
	flex: 1;
	min-width: 0;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.thumb-strip {
	width: 100%;
	margin-top: 12px;
	display: flex;
	justify-content: center;
	justify-content: safe center;
	gap: 6px;
	overflow-x: auto;
	overflow-y: hidden;
	scroll-behavior: smooth;
	-ms-overflow-style: none;
	padding: 4px 2px;
	scrollbar-width: none;

	&::-webkit-scrollbar {
		display: none;
		width: 0;
		height: 0;
	}

	.thumb-item {
		flex: 0 0 auto;
		width: 56px;
		height: 56px;
		padding: 0;
		border: 2px solid transparent;
		border-radius: 4px;
		overflow: hidden;
		cursor: pointer;
		background: none;
		opacity: 0.65;
		transition: opacity 0.2s, transform 0.2s, border-color 0.2s;

		img {
			display: block;
			width: 100%;
			height: 100%;
			object-fit: cover;
		}

		&:hover {
			opacity: 1;
			transform: translateY(-2px);
		}

		&.active {
			opacity: 1;
			border-color: #d97706;
		}
	}
}

.img-box {
	cursor: zoom-in;
}

.album {
	.album-container {
		padding-top: 50px;
		padding-left: 20px;
		padding-right: 20px;
		display: flex;

		.left-container {
			flex: 2.5;
			min-width: 0;

			.gallery {
				display: flex;
				justify-content: space-between;

				.nav {
					display: flex;
					position: unset;
					align-items: center;
					justify-content: center;
					width: 100px;

					// height: calc(100% - 64px);
					.icon {
						// color: #CACACA;
						position: unset;
						margin-top: 0;
						transform: none;
						font-size: 40px;
						transition: all 0.25s cubic-bezier(0.3, 0.55, 0.1, 1);

						&:hover {
							color: #cacaca;
							cursor: pointer;
						}
					}
				}

				.navl .icon:hover {
					transform: translateX(30%);
				}

				.navr .icon:hover {
					transform: translateX(-30%);
				}

				.img-box {

					// width: 100%;
					// flex: 1;
					// width: 100%;
					// height: 400px;
					// overflow: hidden;
					img {
						// width: 95%;
						// height: 100%;
						// object-fit: cover; /* 图片保持比例铺满盒子 */
					}
				}
			}

			.nav {
				display: flex;
			}
		}

		.right-container {
			flex: 1;

			// background-color: aliceblue;
			.tablist {
				padding: 0.25rem;
				position: relative;
				background-color: #fff;
				border-radius: 12px;
				border: 2px solid #eaeaea;
				margin-bottom: 1rem;
				// width: ;
				display: flex;

				// flex-wrap: nowrap;
				// justify-content: center;
				// box-shadow: 0px 0px 5px 0px rgba(0, 0, 0, 0.02), 0px 2px 10px 0px rgba(0, 0, 0, 0.06), 0px 0px 1px 0px rgba(0, 0, 0, 0.3);
				// align-items: center;
				.tab-item {
					flex: 1;
					cursor: pointer;
					padding-top: 0.25rem;
					padding-bottom: 0.25rem;
					padding-left: 0.75rem;
					padding-right: 0.75rem;
					border-radius: 8px;
					background-color: transparent;
					font-size: 16px;
					display: flex;
					justify-content: center;
					align-items: center;
					z-index: 1;

					.iconfont {
						margin-right: 5px;
						font-size: 20px;
					}
				}

				.active {
					color: #fff;
				}
			}

			.tab-content {
				// width: 400px;
				height: 100%;
				// background-color: aqua;
			}
		}
	}
}
</style>
