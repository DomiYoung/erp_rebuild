<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-08-31 15:53:56
 * @LastEditors: etong
 * @LastEditTime: 2020-08-31 16:48:37
-->
<template>
<span>
    <span v-if="data.length < maxLen">
        <span class="tj">{{data}}</span>
    </span>
    <span v-else>
        <transition name="draw">
            <span class="tj">
                {{showBtn?sliceStr:data}}
                <span class="btnWord" @click="showBtn=!showBtn"><i :class='showBtn?"el-icon-arrow-down":"el-icon-arrow-up"'></i></span>
            </span>
        </transition>
    </span>
</span>
</template>

<script>
export default {
    name: "UnfoldText",
    data() {
        return {
            showBtn: true,
        }
    },
    props: {
        // 数据
        data: {
            type: String,
            default: ''
        },
        // 最大长度
        maxLen: {
            type: Number,
            default: 80
        },
    },
    computed: {
        sliceStr() {
            if (this.data != null) {
                return this.data.substring(0, this.maxLen) + "...";
            }
            return '';
        }
    },
}
</script>

<style lang="scss" scoped>
.tj {
    text-align: justify;
}

.btnWord {
    color: cornflowerblue;
    cursor: pointer;
    word-break: keep-all;
}
.transition_dom {
    transition: all 0.3s linear 0s;
}

.draw-enter-active, .draw-leave-active {
  transition: all 1s ease;
}
.draw-enter, .draw-leave-to /* .fade-leave-active below version 2.1.8 */ {
  height: 0;
}

</style>