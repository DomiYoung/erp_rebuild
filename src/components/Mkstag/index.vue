<template>
    <div :class="['mkstag',activeName]" :style="styleCss">
        <slot></slot>
    </div>
</template>

<script>
// 可认领   --- primary
// 未认领   --- info
// 认领驳回 --- danger
// 待审核入账  --- ready
// 已入账  ---  success
export default {
    name:'Mkstag',
    props:{
       type:{
           type:String,
           default:'primary'
       },
       styleCss:{
           type:Object,
           default:() => {}
       }
    },
    created(){
        this.handleType();   
    },
    data(){
        return {
            activeName:'',
        }
    },
    methods: {
        handleType(){
            if(this.type ==='primary'){
                this.activeName = 'primary';
            }else if(this.type === 'info'){
                this.activeName = 'info';
            }else if(this.type === 'danger'){
                this.activeName = 'danger';
            }else if(this.type === 'ready'){
                this.activeName = 'ready';
            }else if(this.type === 'success'){
                this.activeName = 'success';
            }else {
                this.activeName = 'primary';
            }    
        }
    },
    watch:{
        type:{
            handler(){
                this.handleType();
            }
        }  
    }
}
</script>

<style scoped>
    .mkstag{
        display:inline-block;
        padding:3px 8px;
        font-size:12px;
        border-radius:8px;
        line-height:12px;
    }
    .primary{
        background-color:#f0d3fd;
        border:1px solid #750794;
        color:#750794;
        cursor:pointer;
    }
    .info{
        background-color:#fdfaef;
        border:1px solid #967f3f;
        color:#967f3f;
    }
    .danger{
        background-color:#f9f1f2;
        border:1px solid #a27277;
        color:#a27277;
    }
    .ready{
        background-color:#ecf3fe;
        border:1px solid #889aba;
        color:#889aba; 
    }
    .success{
        background-color:#daedce;
        border:1px solid #5c7d44;
        color:#5c7d44; 
    }
</style>