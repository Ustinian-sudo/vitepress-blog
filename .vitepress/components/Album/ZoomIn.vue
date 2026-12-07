<script lang="ts" setup>
defineProps<{
	open: boolean
	src: string
	current: number
	total: number
}>()

const emit = defineEmits<{
	(e: 'close'): void
	(e: 'prev'): void
	(e: 'next'): void
}>()
</script>

<template>
	<Teleport to="body">
		<Transition name="preview">
			<div v-if="open" class="preview-mask" @click.self="emit('close')">
				<button class="preview-close" type="button" aria-label="关闭预览" @click="emit('close')">×</button>
				<button class="preview-nav prev" type="button" aria-label="上一张" @click.stop="emit('prev')">
					<span class="iconfont icon-zuojiantou1"></span>
				</button>
				<img :key="current" :src="src" class="preview-img" alt="" />
				<button class="preview-nav next" type="button" aria-label="下一张" @click.stop="emit('next')">
					<span class="iconfont icon-youjiantou1"></span>
				</button>
				<div class="preview-counter">{{ current }} / {{ total }}</div>
			</div>
		</Transition>
	</Teleport>
</template>

<style lang="scss" scoped>
.preview-mask {
	position: fixed;
	inset: 0;
	z-index: 3000;
	display: flex;
	align-items: center;
	justify-content: center;
	background-color: rgba(0, 0, 0, 0.85);
	cursor: zoom-out;
}

.preview-img {
	max-width: 90vw;
	max-height: 85vh;
	object-fit: contain;
	cursor: default;
	animation: preview-zoom 0.28s ease;
}

.preview-close {
	position: absolute;
	top: 20px;
	right: 24px;
	width: 40px;
	height: 40px;
	border: none;
	border-radius: 50%;
	background-color: rgba(255, 255, 255, 0.12);
	color: #fff;
	font-size: 24px;
	line-height: 1;
	cursor: pointer;
	transition: background-color 0.2s;

	&:hover {
		background-color: rgba(255, 255, 255, 0.25);
	}
}

.preview-nav {
	position: absolute;
	top: 50%;
	transform: translateY(-50%);
	width: 48px;
	height: 48px;
	border: none;
	border-radius: 50%;
	background-color: rgba(255, 255, 255, 0.12);
	color: #fff;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: background-color 0.2s;

	&:hover {
		background-color: rgba(255, 255, 255, 0.25);
	}

	&.prev {
		left: 24px;
	}

	&.next {
		right: 24px;
	}

	.iconfont {
		font-size: 22px;
	}
}

.preview-counter {
	position: absolute;
	bottom: 24px;
	left: 50%;
	transform: translateX(-50%);
	color: rgba(255, 255, 255, 0.75);
	font-size: 14px;
	letter-spacing: 0.05em;
}

.preview-enter-active,
.preview-leave-active {
	transition: opacity 0.25s ease;
}

.preview-enter-from,
.preview-leave-to {
	opacity: 0;
}

@keyframes preview-zoom {
	from {
		opacity: 0;
		transform: scale(0.9);
	}

	to {
		opacity: 1;
		transform: scale(1);
	}
}
</style>
