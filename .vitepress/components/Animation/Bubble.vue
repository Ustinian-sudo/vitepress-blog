<script lang="ts" name="Bubble" setup></script>

<template>
    <div class="bubble-wrap">
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
        <div class="bubble"></div>
    </div>
</template>

<style lang="scss">
.bubble-wrap {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: -10;
}

.bubble {
    position: absolute;
    bottom: -100px;
    border-radius: 50%;
    border: 2px solid #fff;
    box-shadow: inset 0 0 8px #383838;
    animation: flutter 10s infinite;
    opacity: 0;
    will-change: transform;
}

@keyframes flutter {
    0% {
        transform: translate3d(0, 0, 0);
        opacity: 1;
    }

    50% {
        transform: translate3d(100px, -50vh, 0);
        opacity: 0.5;
    }

    100% {
        transform: translate3d(0, -100vh, 0);
        opacity: 0;
    }
}

.bubble:nth-child(1) {
    left: -10%;
    width: 50px;
    height: 50px;
    animation-duration: 9s;
    animation-delay: 0.1s;
}

.bubble:nth-child(2) {
    left: 15%;
    width: 20px;
    height: 20px;
    animation-duration: 6s;
    animation-delay: 1.5s;
}

.bubble:nth-child(3) {
    left: 20%;
    width: 60px;
    height: 60px;
    animation-duration: 10s;
}

.bubble:nth-child(4) {
    left: 30%;
    width: 30px;
    height: 30px;
    animation-duration: 5.5s;
    animation-delay: 1.5s;
}

.bubble:nth-child(5) {
    left: 40%;
    width: 50px;
    height: 50px;
    animation-duration: 12s;
}

.bubble:nth-child(6) {
    left: 50%;
    width: 20px;
    height: 20px;
    animation-duration: 6s;
    animation-delay: 1s;
}

.bubble:nth-child(7) {
    left: 60%;
    width: 40px;
    height: 40px;
    animation-duration: 8s;
    animation-delay: 1s;
}

.bubble:nth-child(8) {
    left: 65%;
    width: 60px;
    height: 60px;
    animation-duration: 15s;
}

.bubble:nth-child(9) {
    left: 80%;
    width: 55px;
    height: 55px;
    animation-duration: 9s;
    animation-delay: 0.5s;
}

.bubble:nth-child(10) {
    left: 100%;
    width: 40px;
    height: 40px;
    animation-duration: 12s;
}

.bubble:nth-child(11) {
    left: 10%;
    width: 50px;
    height: 50px;
    animation-duration: 12s;
    animation-delay: 1s;
}

.bubble:nth-child(12) {
    left: 25%;
    width: 40px;
    height: 40px;
    animation-duration: 12s;
}

.bubble:nth-child(13) {
    left: 35%;
    width: 70px;
    height: 70px;
    animation-duration: 10s;
    animation-delay: 0.5s;
}

.bubble:nth-child(14) {
    left: 85%;
    width: 45px;
    height: 45px;
    animation-duration: 12s;
}

.bubble:nth-child(15) {
    left: -20%;
    width: 35px;
    height: 35px;
    animation-duration: 8s;
}
</style>
