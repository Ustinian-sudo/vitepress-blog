<script lang="ts" setup>
type InfoItem = {
	label: string
	value: string
}

defineProps<{
	activeTab: number
	photoTags: string[]
	shootingNote: string
	exifInfo: InfoItem[]
	copyrightInfo: InfoItem[]
}>()
</script>

<template>
	<div v-if="activeTab === 0" class="detail-panel">
		<div class="info-card">
			<div class="info-title">
				<span class="iconfont icon-tupian"></span>
				<p>标签</p>
			</div>
			<div class="tag-list">
				<span class="tag" v-for="tag in photoTags" :key="tag">{{ tag }}</span>
			</div>
		</div>
		<div class="info-card">
			<div class="info-title">
				<span class="iconfont icon-tuwenzixun"></span>
				<p>留言</p>
			</div>
			<p class="shooting-note">{{ shootingNote }}</p>
		</div>
	</div>
	<div v-else-if="activeTab === 1" class="info-card">
		<div class="info-title">
			<span class="iconfont icon-canshu"></span>
			<p>Exif 信息</p>
		</div>
		<div class="info-list">
			<div class="info-item" v-for="item in exifInfo" :key="item.label">
				<span class="label">{{ item.label }}</span>
				<span class="value">{{ item.value }}</span>
			</div>
		</div>
	</div>
	<div v-else class="info-card">
		<div class="info-title">
			<span class="iconfont icon-banquan"></span>
			<p>版权信息</p>
		</div>
		<div class="info-list single-column">
			<div class="info-item" v-for="item in copyrightInfo" :key="item.label">
				<span class="label">{{ item.label }}</span>
				<span class="value">{{ item.value }}</span>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.info-card {
	padding: 1rem;
	background-color: #fff;
	border-radius: 12px;
	border: 2px solid #eaeaea;
	color: #000000;
	font-weight: bolder;

	.info-title {
		display: flex;
		align-items: center;

		.iconfont {
			font-size: 18px;
		}

		p {
			font-size: 14px;
			margin-left: 0.3rem;
		}
	}

	.info-list {
		margin-top: 0.75rem;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem 1rem;

		&.single-column {
			grid-template-columns: 1fr;
		}

		.info-item {
			display: flex;
			font-size: 13px;
			line-height: 1.5;

			.label {
				flex-shrink: 0;
				color: #888888;
				font-weight: normal;
				margin-right: 0.5rem;
			}

			.value {
				word-break: break-all;
			}
		}
	}
}

@media (max-width: 719px) {
	.info-card .info-list {
		grid-template-columns: 1fr;
	}
}

.detail-panel {
	display: flex;
	flex-direction: column;
	gap: 1rem;
}

.tag-list {
	margin-top: 0.75rem;
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;

	.tag {
		padding: 0.2rem 0.6rem;
		font-size: 12px;
		font-weight: normal;
		color: #0366d6;
		background-color: rgba(3, 102, 214, 0.1);
		border-radius: 999px;
	}
}

.shooting-note {
	margin-top: 0.75rem;
	font-size: 13px;
	font-weight: normal;
	line-height: 1.7;
	color: #555555;
}
</style>
