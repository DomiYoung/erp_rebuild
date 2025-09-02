<template>
    <div>
        <!-- 待业务审核 -->
        <PendingBusinessReview  v-if="bfFlag === 'PendingBusinessReview'"></PendingBusinessReview>
        <!-- 待财务审核 -->
        <PendingFinanceReview  v-if="bfFlag === 'PendingFinanceReview'"></PendingFinanceReview>
    </div>
</template>
<script>
import PendingBusinessReview from './PendingBusinessReview' // 待业务审核
import PendingFinanceReview from './PendingFinanceReview' // 带财务审核
export default {
    components:{
       PendingBusinessReview,
       PendingFinanceReview
    },
    data(){
        return {
            bfFlag:''
        }
    },
    created(){
        this.bfFlag = this.$route.query.bfFlag
    }
}
</script>


<style lang="scss" scoped>
    
</style>