<template>
    <div class="app-container">
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.channel_id' class="filter-item" clearable style="width: 150px;" placeholder='选择渠道' @keyup.enter.native="handleFilter">
                <el-option v-for="item in bigChannelList " :key="item.id" :label="item.group_name" :value="item.id">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.owner_id' class="filter-item" clearable style="width: 150px;" placeholder='选择负责人' @keyup.enter.native="handleFilter">
                <el-option v-for="item in bigChannelOwnerList" :key="item.owner_id" :label="item.owner_name" :value="item.owner_id">
                </el-option>
            </el-select>
            <el-input placeholder='请输入助记码' v-trim v-model='listQuery.mmemonic_code' clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter"  />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"></el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd({}, 2)">创建子级渠道</el-button>
            <el-button v-waves class="filter-item" type="default" round :icon="csvFlag?'el-icon-loading':'el-icon-download'" :disabled="csvFlag" @click="handleExport">导出</el-button>
        </div>
        <el-table v-loading="listLoading"  @header-contextmenu="openHeaderMenu" @row-contextmenu="openMenu" 
        @row-click="openMenu" @header-dragend="handleDragent"  ref="table" 
        row-key="id"
        :data="list" border fit stripe highlight-current-row  style="width: 100%;"
        :row-style="{height:'40px'}" 
        default-expand-all
        :height="height-50-summaryHeight" header-cell-class-name="headerstyle2" class="tableStyle2">
            <el-table-column label="序号" align="left" width="80" prop="sort" sortable type="index">
                <!-- <template slot-scope="scope">
                    <span>{{ scope.row.serial_number }}</span>
                </template> -->
            </el-table-column>
            <el-table-column label="渠道助记码" align="left" width="80" prop="mmemonic_code" type="">
                <template slot-scope="scope">
                    <span>{{ scope.row.mmemonic_code }}</span>
                </template>
            </el-table-column>
            <el-table-column label="一级渠道" align="left" width="120" prop="group_name">
                <template slot-scope="scope">
                    <!-- <el-row> -->
                        <!-- <el-col :span="18" align="right"> -->
                            <span>{{ scope.row.group_name }}</span>
                        <!-- </el-col> -->
                        <!-- <el-col :span="6" align="left">
                            <el-button v-if="scope.row.children&&scope.row.children.length>0" :icon="!scope.row.expansion?'el-icon-plus':'el-icon-minus'" @click="toogleExpand(scope.row)"></el-button>
                        </el-col> -->
                    <!-- </el-row> -->
                </template>
            </el-table-column>
            <el-table-column label="一级负责人" align="left" width="80" prop="owner_name">
                <template slot-scope="scope">
                    <span>{{ scope.row.owner_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="二级渠道" align="left" width="220" prop="group_name_level_2">
                <template slot-scope="scope">
                    <span>{{ scope.row.group_name_level_2 }}</span>
                </template>
            </el-table-column>
            <el-table-column label="二级负责人" align="left" width="80" prop="owner_level_2">
                <template slot-scope="scope">
                    <span>{{ scope.row.owner_level_2 }}</span>
                </template>
            </el-table-column>
            <el-table-column label="联系电话" align="left" width="100" prop="mobile">
                <template slot-scope="scope">
                    <span>{{ scope.row.mobile }}</span>
                </template>
            </el-table-column>
            <el-table-column label="数据统计维度" align="left" width="100" prop="real_channel_name">
                <template slot-scope="scope">
                    <span>{{ scope.row.real_channel_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="备注" align="left" prop="remarks">
                <template slot-scope="scope">
                    <span>{{ scope.row.remarks }}</span>
                </template>
            </el-table-column>
            <el-table-column label="创建人" align="left" width="80" prop="create_name">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="创建时间" align="left" width="140" prop="create_time_yyyymmdd" sortable>
                <template slot-scope="scope">
                    <span>{{ scope.row.create_time_yyyymmdd }}</span>
                </template>
            </el-table-column>
            <el-table-column label="更新人" align="left" width="80" prop="update_name">
                <template slot-scope="scope">
                    <span>{{ scope.row.update_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="更新时间" align="left" width="140" prop="update_time_yyyymmdd" sortable>
                <template slot-scope="scope">
                    <span>{{ scope.row.update_time_yyyymmdd }}</span>
                </template>
            </el-table-column>
        </el-table>
        <HeaderContextmenu ref="headerMenu" :offsetY="80" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
        <el-dialog :title="title" v-if="dialogVisible" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" width="600px">
            <el-form ref="ruleForm" :model="ruleForm" :rules="rules" label-position="right" label-width="120px">
                    <el-form-item v-if="!ruleForm.parent_group_id" label='一级渠道' prop='id' class="settle-method-container">
                        <el-select :disabled="isDisabled"  v-trim v-model='ruleForm.id' clearable filterable placeholder='请选择一级渠道'>
                            <el-option v-for="item in bigChannelList" :key="item.id" :label="item.group_name" :value="item.id">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item v-if="ruleForm&&ruleForm.parent_group_id > 0" label='一级渠道' prop='parent_group_id' class="settle-method-container">
                        <el-select :disabled="isDisabled"  v-trim v-model='ruleForm.parent_group_id' clearable filterable placeholder='请选择一级渠道'>
                            <el-option v-for="item in bigChannelList" :key="item.id" :label="item.group_name" :value="item.id">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item v-if="level==1" label='助记码' prop='mmemonic_code'>
                        <el-input placeholder='请输入助记码' clearable v-trim v-model='ruleForm.mmemonic_code'></el-input>
                    </el-form-item>
                    <el-form-item v-if="level==2" label='二级渠道' prop='group_name'>
                        <el-input placeholder='请输入二级渠道' clearable v-trim v-model='ruleForm.group_name'></el-input>
                    </el-form-item>
                    <el-form-item label='负责人' prop='owner'>
                        <el-select v-trim v-model='ruleForm.owner' remote :remote-method="remoteMethod" style="width:100%;" reserve-keyword clearable filterable placeholder='请选择负责人'>
                            <el-option v-for="item in cpBigChannelOwnerList" :key="item.owner_id" :label="item.owner_name" :value="item.owner_id">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item v-if="level==2" label='数据统计维度' prop='real_channel_id'>
                        <el-select v-trim v-model='ruleForm.real_channel_id' clearable filterable style="width:100%;" placeholder='请选择数据统计渠道,选择后数据按此渠道进行汇总'>
                            <el-option v-for="item in realChannelList" :key="item.id" :label="item.group_name" :value="item.id">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label='联系电话' prop='mobile'>
                        <el-input placeholder='请输入联系电话' clearable v-trim v-model='ruleForm.mobile'></el-input>
                    </el-form-item>
                    <el-form-item label='备注' prop='remarks'>
                        <el-input placeholder='请输入备注' clearable type="textarea" v-trim v-model='ruleForm.remarks'></el-input>
                    </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" :loading="adoptLoading" @click="handleApprove()">确认</el-button>
            </div>
        </el-dialog>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" 
                    icon="el-icon-circle-plus-outline"
                    v-if="!activeTableRow.group_name_level_2"
                    @click.native="handleAdd(activeTableRow, 2)">
                    <span>新增下级</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" 
                    icon="el-icon-edit"
                    @click.native="handleEdit(activeTableRow)">
                    <span>修改</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" 
                    icon="el-icon-delete"
                    @click.native="handleDel(activeTableRow)">
                    <span>删除</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-document">
                    <Log title='操作日志' showType="text" type="bcst_grouping_unit_tbl" :id="activeTableRow.id" />
                </el-dropdown-item>
            </div>
        </Contextmenu>
    </div>
</template>

<script>
import "@/styles/brandTarget/index.scss";
import Apis from "@/api/brandTarget/channelAndManager";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, debounce } from "@/utils/index";
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import Log from "@/components/Log";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name:'ChannelAndManager',
    components: {
        Contextmenu,
        HeaderContextmenu,
        Log,
    },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    },
    data(){
        return {
            total: 0,
            listLoading: true, // 加载loading
            listQuery: {
            }, //搜索条件
            list: [],
            activeTableRow: {},
            summaryHeight: 0,
            field_conf: {},
            bigChannelOwnerList: [], // 负责人
            bigChannelList: [], // 渠道
            dialogVisible: false, //
            title: '新增子级-二级',
            ruleForm: {},
            formdata: {},
            rules: {
                id: [
                    { required: true, message: "请选择", trigger: "change" }
                ],
                parent_group_id: [
                    { required: true, message: "请选择", trigger: "change" }
                ],
                owner: [
                    { required: true, message: "请选择", trigger: "change" }
                ],
                real_channel_id: [
                    { required: true, message: "请选择", trigger: "change" }
                ],     
                group_name: [
                    { required: true, message: "请输入", trigger: "blur" }
                ],
                mmemonic_code: [
                    { required: true, message: "请输入", trigger: "blur" }
                ],
                mobile: [
                    {
                        message: '请填写正确的手机号或者电话',
                        pattern:  /^(1[3567849]\d{9})$/,
                        trigger: "change"
                    }
                ],
            },
            adoptLoading: false, //
            isEdit: false,
            isDisabled: false, // 
            csvFlag: false,
            cpBigChannelOwnerList: [], // 
            realChannelList: [], // 实际统计渠道
        }
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
        });
    },
    created(){
        this.getInfo();
        this.getList();
    },
    methods:{
        checkPermissionByMeta,
        parseTime,
        amountFormat,
        handleFilter() {
            this.getList();
        }, 
        getInfo(){
            // 获取渠道
            Apis.GetBigChannelList().then(res => {
                if(res.data.res_status_code == 0){
                    this.bigChannelList = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    }) 
                }
            }),
            // 获取负责人
            Apis.GetBigChannelOwnerList().then(res => {
                if(res.data.res_status_code == 0){
                    this.bigChannelOwnerList = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    }) 
                }
            }),
            // 获取数据统计维度
            Apis.GetRealChannelList().then(res => {
                if(res.data.res_status_code == 0){
                    this.realChannelList = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    }) 
                }
            })
        },
        getList(){
            this.listLoading = true;
            let listQuery = Object.assign({},this.listQuery);
            Apis.GetSalesBreakdownList(listQuery).then(res => {
                this.listLoading = false;
                if (res.data.res_status_code == 0) {
                    let pageList = res.data.res_content.slice(0);
                    this.list = pageList;
                    console.log(this.editChildrenInfo(pageList))
                    this.$nextTick(() => {
                        this.$refs["table"].doLayout();
                    });
                    this.$nextTick(() => {
                        this.summaryHeight = 1;
                        this.$refs.table.doLayout();
                    });
                } else {
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        openHeaderMenu(column, event) {
            this.$refs.headerMenu.openMenu(column, event);
        },
        handleDragent(newWidth, oldWidth, column, event) {
            this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
        },
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        },
        /**
         * @description: 递归修改children下字段 
         * @param {*}
         * @return {*}
         */
        editChildrenInfo( data, n ) {
            console.time("sort");
            if(!data) return;
            let len = 0;
            let _childrenArr = data;
            let _type = Object.prototype.toString.call(_childrenArr)==='[object Array]';
            if( _childrenArr.length>0 && _type) {
                while(len < _childrenArr.length) {
                    let _curData = _childrenArr[len];
                    _curData['expansion'] = true; // 默认全部展开
                    if(_curData.children) {
                        _curData.children.map(item=>{
                            item.group_name_level_2 = item.group_name;
                            item.group_name = '';
                            item.owner_level_2 = item.owner_name;
                            item.owner_name = '';
                            if(item.children) {
                                this.editChildrenInfo(item.children);
                            };
                            return item;
                        })
                    }
                    len++;
                }
            };
            console.timeEnd("sort");
        },
        handleAdd(data, level) {
            this.dialogVisible = true;
            this.level = 2;
            this.isDisabled = false;
            this.isEdit = false;
            this.ruleForm = {};
            this.title = '新增子级-二级';
            // this.cpBigChannelOwnerList = this.bigChannelOwnerList.slice(0);
            if( 'id' in data ) {
                // this.isEdit = true;
                this.isDisabled = true;
                (+data.parent_group_id === 0) && this.$set(this.ruleForm, 'id', data['id']);
            }
        },
        /**
         * @description: 
         * @param {*}
         * @return {*}
         */
        handleEdit(data) {
            // 判断一级二级 
            let level = data.group_name_level_2?2:1;
            console.log(level);
            this.dialogVisible = true;
            this.level = level;
            this.isEdit = true;
            this.isDisabled = true;
            let _cpData = Object.assign({}, data);
            this.ruleForm = _cpData;
            this.remoteMethod();
            level === 2 && (this.ruleForm['group_name'] = _cpData.group_name_level_2); // 二级渠道修改时
            this.title = level === 1?'修改一级渠道':'修改子级-二级';
        },
        /**
         * @description: 
         * @param {*} row
         * @return {*}
         */
        toogleExpand(row) {
            let $table = this.$refs.table;
            row.expansion = !row.expansion;
            $table.toggleRowExpansion(row);
        },
        /**
         * @description: 删除
         * @param {type} 
         * @return {type} 
         */
        handleDel(row){
            // 判断是否是一级渠道
            if( +row.parent_group_id === 0 && row.children && row.children.length > 0 ) {
                this.$message({
                    type: 'error',
                    message: '当前渠道下有子级渠道，不可直接删除，如需删除，请先删除子级渠道'
                });
                return;
            };
            this.$confirm("确认删除?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
                beforeClose:(action, instance, done) => {
                    if(action === 'confirm'){
                        instance.confirmButtonLoading = true;
                        instance.confirmButtonText = '执行中...';
                        Apis.DeleteBcstChannelLeader({ ...row }).then(response => {
                            if (response.data.res_status_code == 0) {
                                this.$message({
                                    type: "success",
                                    message: "删除成功"
                                });
                                this.handleFilter();
                            } else {
                                this.$message({
                                    type: "error",
                                    message: response.data.res_message
                                });
                            };
                            done();
                            instance.confirmButtonLoading = false;
                        });
                    }else{
                        done();
                    }
                }
                }).then(() => {

            }).catch((err) =>{
                console.log(err)
            })
        },
        /**
         * @description: 提交草稿 save draft
         * @param type {String} 1 审批
         * @return:
         */
        handleApprove: function (type = 0) {
            this.$refs["ruleForm"].validate((valid) => {
                if (!valid) return;
                !this.isEdit && (this.ruleForm['group'] = 'GRP');
                let formdata = JSON.parse(JSON.stringify(this.ruleForm));
                console.log(formdata)
                if(+this.level === 2) {
                    !this.isEdit && (formdata['parent_group_id'] = formdata.id);
                    !this.isEdit && delete formdata.id;
                }
                let params = {
                    ...formdata,
                };
                this.adoptLoading = true;
                Apis.EditSalesBreakdownNode(params).then((response) => {
                    this.adoptLoading = false;
                    if (response.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "操作成功！",
                        });
                        this.handlerClose();
                    } else {
                        this.$message({
                            type: "error",
                            message: response.data.res_message,
                        });
                    }
                }).catch(( err )=>{
                    this.adoptLoading = false;
                })
            });
        },
        /**
         * @description: 关闭
         * @param {type} 
         * @return {type} 
         */
        handlerClose() {
            this.dialogVisible = false; // 关闭
            this.getList();
        },
        /**
         * @description: 获取二级负责人
         * @param {*}
         * @return {*}
         */
        remoteMethod( query ) {
            let queryObj = {};
            if( this.ruleForm.owner && !query ) {
                queryObj = {
                    owner_id: this.ruleForm.owner,
                    owner_name: this.ruleForm.owner_name
                }
            }else{
                queryObj = {
                    owner_id: 0,
                    owner_name: query
                };
            }
            debounce(this.GetChannelOwnerListByName(queryObj), 500);
        },
        GetChannelOwnerListByName(queryObj) {
            Apis.GetChannelOwnerListByName( queryObj ).then(( response ) => {
                if (response.data.res_status_code == 0) {
                    this.cpBigChannelOwnerList = response.data.res_content&&response.data.res_content.slice(0);
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message,
                    });
                }
            }).catch(( err )=>{
                this.adoptLoading = false;
            })
        },
        /**
         * @description: 导出
         * @param {*}
         * @return {*}
         */
        handleExport() {
            this.csvFlag = true;
            Apis.ExportSalesBreakdownList(this.listQuery).then(res => {
                this.csvFlag = false;
                if (res.data.res_status_code == 0) {
                    window.open(res.data.res_content);
                } else {
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
                }
            }).catch(( err )=>{
                this.csvFlag = false;
            })
        }

    }

}
</script>


<style lang="scss" scoped>
/deep/.noIconExpendTable.el-table  {
    // & [class*=el-table__row--level] .el-table__expand-icon {
    //     display: none;
    // }
    // & .el-table__indent {
    //     padding-left: 0!important;
    // }
    // & .el-table__placeholder {
    //     width: 0px;
    // }
    // & .el-button {
    //     width: 16px;
    //     height: 16px;
    //     padding: 1px;
    //     margin-left: 6px;
    //     vertical-align: -1px;
    //     box-sizing: border-box;
    //     background: #ababab;
    //     color: #fff;
    //     i {
    //         font-size: 12px;
    //     }
    // }
}
</style>