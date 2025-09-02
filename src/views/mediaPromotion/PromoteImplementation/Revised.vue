
<template>
    <!-- 修改/确认合作内容 mks -->
    <el-drawer
        title="确认合作"
        :visible.sync="drawer"
        size="70%"
        direction="rtl"
        class="allmeadia"
        :before-close="handleClose">
        <el-table :height="height" :key="0" border ref="table" class="tableSRevised newAddScheme" :data="newArrList" :cell-class-name="changeCellClass" :row-class-name="changeRowClass" :span-method="arraySpanMethod" fit  style="width:100%;">
            <el-table-column label='红人' width="180" prop='celeb_nickname' align="center">
                <template slot-scope="scope">
                    <div class="flexred">
                        <RedHead :name="scope.row.celeb_nickname" :type="scope.row.celeb_type" :typeName="scope.row.celeb_type_name"></RedHead>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='方案名' width="140" prop='project_name' align="left">
                <template slot-scope="scope">
                   <span>{{ scope.row.project_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='平台' width="120" prop='plateform_code' align="left">
                <template slot-scope="scope">
                    <el-select v-trim v-model="scope.row.plateform_code" style="100%"   placeholder="平台">
                        <el-option v-for="item in plateformList" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </template>
            </el-table-column>
            <el-table-column label='形式' width="140" prop='work_type_code' align="left">
                <template slot-scope="scope">
                    <el-select :disabled="scope.row.work_type == 1" v-trim v-model="scope.row.work_type_code" style="100%"   placeholder="形式">
                        <el-option v-for="item in worktypeList" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </template>
            </el-table-column>
            <el-table-column label='类型' width="120" prop='promote_type' align="left">
                <template slot-scope="scope">
                    <el-select :disabled="scope.row.work_type === 1" v-trim v-model="scope.row.promote_type" style="100%"   placeholder="类型">
                        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </template>
            </el-table-column>
            <el-table-column label='合同金额' width="120" prop='contract_cost' align="left">
                <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.contract_cost" @keyup.native="handleKeyUp($event)" style="width:100%;">
                    </el-input>
                </template>
            </el-table-column>
            <el-table-column label='平台金额' width="100" prop='platform_cost' align="left">
                <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.platform_cost" @keyup.native="handleKeyUp($event)" style="width:100%;">
                    </el-input>
                </template>
            </el-table-column>
            <el-table-column label='佣金比例' width="120" prop='commission_rate' align="left">
                <template slot-scope="scope">
                    <el-input :disabled="scope.row.work_type == 1 || scope.row.promote_type == 1" @keyup.native="handleKeyUpCommissRate($event)" v-trim v-model="scope.row.commission_rate" style="width:100%;" placeholder="佣金比例">
                        <template slot="append">%</template>
                    </el-input>
                </template>
            </el-table-column>
            <el-table-column label='首款比例' width="140" prop='first_pay_rate' align="left">
                <template slot-scope="scope">
                    <el-input @keyup.native="handleKeyUpCommissRate($event)" @blur="handleFirstRateCopy(scope.row)" v-trim v-model="scope.row.first_pay_rate" style="width:100%;" placeholder="首款比例">
                        <template slot="append">%</template>
                    </el-input>
                </template>
            </el-table-column>
            <el-table-column label='推广投放日期' min-width="160" prop='publish_time' align="left">
                <template slot-scope="scope">
                    <el-date-picker style="width:100%;" v-trim v-model="scope.row.publish_time" type="date" value-format='yyyy-MM-dd' placeholder="选择日期">
                    </el-date-picker>  
                </template>
            </el-table-column>
        </el-table>
        <div class="btn">
            <span class="red fz-s">推广金额、佣金、首款比例增加，合作形式、类型变更后，该条推广需要重新审批</span>
            <el-button v-waves class="filter-item" type="primary"  @click="handleSure">确认</el-button>
            <el-button v-waves class="filter-item" @click="drawer=false">取消</el-button>
        </div>
    </el-drawer>
</template>

<script>
import "@/styles/mediaPromotion/index.css";
import Api from "@/api/mediaPromotion/promoteImplementation"
import { parseTime, amountFormat, rideClac, excClac } from "@/utils/index";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import RedHead from "../components/RedHead"
export default {
    name:'Revised',
    directives: { waves },
    props:{
        height:{
            type:Number
        },
        arrList:{
            type:Array,
            default:() => {
                return []
            }
        }
    },
    components:{
       RedHead 
    },
    created(){
        this.getInfo();
    },
    data(){
        return {
            drawer:false,
            plateformList:[], // 平台
            worktypeList:[], // 形式
            typeList:[], // 类型
            spanArr: [],
            newArrList:[],
            position: "",
        }
    },
    methods: {
        rideClac,
        excClac,
        handleKeyUp(e) {
            let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
            if (reg.test(e.target.value)) {
                e.target.value = e.target.value.replace(reg, "$2$3$4");
            } else {
                e.target.value = "";
            }
        },
        // 输入佣金比例
        handleKeyUpCommissRate(e) {
            let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
            if (reg.test(e.target.value)) {
                if (Number(e.target.value) <= 100) {
                e.target.value = e.target.value.replace(reg, "$2$3$4");
                } else {
                e.target.value = "";
                }
            } else {
                e.target.value = "";
            }
        },
        // 公用请求
        handleCommonReauest(str,strList){
             GetBaseDataByCodetype({ codetype: str }).then(
                response => {
                    if (response.data.res_status_code == 0) {
                        this[strList] = response.data.res_content;
                    } else {
                        this.$message({
                        type: "error",
                        message: response.data.res_message
                        });
                    }
                }
            );
        },
        getInfo(){
            this.handleCommonReauest('cele_plateform_code','plateformList'); // 平台
            this.handleCommonReauest('cele_work_type','worktypeList'); // 形式
            this.handleCommonReauest('promote_type','typeList'); // 形式
        },
        // 关闭之前
        handleClose(){
           this.drawer = false; 
        },
        // 打开
        handleOpen(){
            this.drawer = true;
        },
         // 确认
        handleSure(){
            this.$confirm('推广金额、佣金、首款比例增加，合作形式、类型变更后，该条推广需要重新审批','请确认合作', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
                beforeClose:(action, instance, done) => {
                    if(action === 'confirm'){
                        instance.confirmButtonLoading = true;
                        instance.confirmButtonText = '执行中...';
                        let newArrList = JSON.parse(JSON.stringify(this.newArrList));
                        newArrList.forEach(item => {
                            this.$set(item,'commission_rate',this.excClac(Number(item.commission_rate),100));
                            this.$set(item,'first_pay_rate',this.excClac(Number(item.first_pay_rate),100));
                        })
                        Api.ModifyExecute({
                            work_list:newArrList
                        }).then(res => {
                            if(res.data.res_status_code == 0){
                                this.$message({
                                    type:'success',
                                    message:'操作成功'
                                })
                                this.drawer = false; 
                                // 刷新列表
                                this.$emit('handleEmitList');
                            }else{
                                this.$message({
                                    type:'error',
                                    message:res.data.res_message
                                })
                            }
                            done();
                            instance.confirmButtonLoading = false;
                        })
                    }else{
                        done();
                    }
                }
            })
            .then(() => {
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消操作'
                });          
            });
        },
        //获取相同的行数
        rowspan() {
        //每次调用清空数据
            this.spanArr = [];
            this.position = 0;
            this.arrList.forEach((item, index) => {
                if (index === 0) {
                this.spanArr.push(1);
                this.position = 0;
                } else {
                if (this.arrList[index].package_id === this.arrList[index - 1].package_id) {
                    this.spanArr[this.position] += 1;
                    this.spanArr.push(0);
                } else {
                    this.spanArr.push(1);
                    this.position = index;
                }
                }
            });
        },
        // 合并行
        arraySpanMethod({ row, column, rowIndex, columnIndex }) {
            if (columnIndex === 0 || columnIndex === 1 || column.property === "first_pay_rate") {
                const _row = this.spanArr[rowIndex];
                const _col = _row > 0 ? 1 : 0;
                return {
                    rowspan: _row,
                    colspan: _col
                };
            }
        },
        // 首款比例第一个填写后面几项跟着更改
        handleFirstRateCopy(row){
            this.newArrList.forEach(item => {
                if(item.package_id === row.package_id){
                    this.$set(item,'first_pay_rate',row.first_pay_rate);
                }
            })
        },
        // 设置行的类
        changeRowClass({ row, rowIndex }) {
            // if (row.is_packaged == 1) {
            //     return "activeRow";
            // }
        },
         //设置单元格的类名
        changeCellClass({ row, column, rowIndex, columnIndex }) {
            // if (columnIndex == 0 && this.spanArr[rowIndex] > 1) {
            //     return "package";
            // }else if(columnIndex == 0 && this.spanArr[rowIndex] <= 1){
            //     return "hidden"
            // }
        },
    },
    watch: {
        drawer(newValue, oldValue) {
            if (newValue) {
                this.rowspan();
            }
        },
        arrList:{
            handler:function(newValue, oldValue){
                this.newArrList = JSON.parse(JSON.stringify(newValue));
                // 处理佣金比例和首款比例
                this.newArrList.forEach(item => {
                    this.$set(item,'commission_rate',this.rideClac(Number(item.commission_rate),100));
                    this.$set(item,'first_pay_rate',this.rideClac(Number(item.first_pay_rate),100));
                })
            },
            deep: true
        }
    }

}
</script>

<style lang="scss" scoped>
.flexred{
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: left;
}

</style>

