<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.project_no' clearable filterable placeholder='项目编号' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in project_no_list" :key="item.id" :label="item.project_no" :value="item.id">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.goods_name' clearable filterable placeholder='商品名称' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in goods_name_list" :key="item.id" :label="item.goods_name" :value="item.id">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.sample_status' clearable filterable placeholder='样品状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status_list" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.brand_code' clearable filterable placeholder='品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brand_code_list" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.goods_type' clearable filterable placeholder='商品分类' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in goods_type_list" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.special' clearable filterable placeholder='是否为特殊化妆品' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in special_list" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.create_user_id' clearable filterable placeholder='申请人' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in create_user_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" :row-style="{height: '55px'}" header-cell-class-name="headerstyle">
      <el-table-column label='项目编号' sortable="custom" prop='project_no' width="150" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.project_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='品牌' sortable="custom" prop='brand_name' width="150" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' sortable="custom" prop='goods_name' width="200" align="left" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='流转状态' show-overflow-tooltip sortable="custom" prop='status' align="left" width="250">
        <template slot-scope="scope">
          <span>{{ scope.row.status_name}}</span>
          <el-popover placement="right" width="600" trigger="click" @show="handleGetDrawDesignStatus(scope.row)">
            <div style="max-height:600px;overflow-y:auto">
              <el-steps direction="vertical" :active="1" v-loading="DrawDesignStatus_loading" v-if="draw_designStatus_list !== 0">
                <el-step :title="parseTime(item.create_time, 'description')" v-for="item in draw_designStatus_list" :key="item.id" icon="el-icon-caret-top">
                  <template slot="description" >
                    <div>{{item.status_log}}</div>
                    <UploadFile :files="item.status_url" :filenames="item.name" id="draw_designStatus_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :isAllow='false'></UploadFile>
                  </template>
                </el-step>
              </el-steps>
              <div v-if="draw_designStatus_list == 0">
                <span style="min-height:300px;text-algin:center;">暂无数据</span>
              </div>
            </div>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看</span>
        </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='适用范围' sortable="custom" prop='indications' width="150" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.indications}}</span>
        </template>
      </el-table-column>
      <el-table-column label='是否为特殊化妆品' sortable="custom" prop='special' width="150" align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.special=='1'">是</el-tag>
          <el-tag type='danger' v-if="scope.row.special=='0'">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='研发人' sortable="custom" prop='designer_name' width="80" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.designer_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='预计出样时间' sortable="custom" prop='expected_out_design_time' width="120" align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='申请人' sortable="custom" prop='create_user_name' width="80" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打样单提交时间' sortable="custom" prop='create_time' align="center" width="120" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='期望交付时间' sortable="custom" prop='expected_delivery_time' width="120" align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='预计上市时间' sortable="custom" prop='expected_market_time' width="120" align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='最后更新时间' sortable="custom" prop='update_time' width="140" align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" v-show="activeTableRow.show_receive_design" @click.native="handleReceiveDesign()">
          <span>接收打样单</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" v-show="activeTableRow.show_edit_recipe" @click.native="handleEdit()">
          <span>编辑配方</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" v-show="activeTableRow.show_audit_recipe" @click.native="handleAuditRecipe()">
          <span>审核配方</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" v-show="activeTableRow.show_delivery_samples" @click.native="handleDeliverySamples()">
          <span>交付样品</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" v-show="activeTableRow.show_submit_recipe" @click.native="handleSubmitRecipe()">
          <span>提交配方审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleProofingPreview()">
          <span>打样单预览</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" v-show="activeTableRow.show_recipe_preview" @click.native="handleShowRecipePreview()">
          <span>配方预览</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 编辑/预览配方 -->
    <!--  :disabled="!isEditRecipe" -->
    <el-dialog :title="isEditRecipe ? '编辑配方' : '预览配方'" :visible.sync="dialogEditRecipeVisible" :append-to-body="true" width="80%" id="proofSheet">
      <el-form v-loading="editRecipeLoading" :model="editRecipeFormdata" :rules="editRecipeRules" id="printEditRecipe" ref="editRecipeRuleForm" label-width="200px" class="demo-ruleForm">
        <el-row>
          <el-col :span="8">
            <el-form-item label='产品类目' prop='goods_type'>
              <el-select v-trim v-model='editRecipeFormdata.goods_type' clearable placeholder='产品分类' style="width: 100%;" class="filter-item">
                <el-option v-for="item in goods_type_list" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='配方名' prop='recipe_name'>
              <el-input placeholder='请输入配方名'  v-trim v-model='editRecipeFormdata.recipe_name'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='样品编号' prop='sample_no'>
              <el-input placeholder='请输入样品编号'  v-trim v-model='editRecipeFormdata.sample_no'></el-input>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="8">
            <el-form-item label='审核人' prop='auditor'>
              <el-select v-trim v-model='editRecipeFormdata.auditor' clearable placeholder='审核人' style="width: 100%;" class="filter-item">
                <el-option v-for="item in recipe_auditor_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col> -->
          <el-col :span="24" v-if="isEditRecipe">
            <el-button class="handle-add-new-col" v-waves @click="handleAddMaterial">+ 添加配方原料</el-button>
            <el-button v-waves class="filter-item" @click="handleImportMaterial">
              <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入配方原料
            </el-button>
          </el-col>
          <el-col :span="24" style="padding-top:20px;">
            <el-table key="1" :data="editRecipeFormdata.recipe_material" border fit highlight-current-row :summary-method="getSummaries" show-summary style="width: 100%;"  >
              <el-table-column label="相" prop="item" align="center" width="80">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.item"></el-input>
                </template>
              </el-table-column>
              <el-table-column label="序号" prop="index" align="center" width="80">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.index"></el-input>
                </template>
              </el-table-column>
              <el-table-column label="原料编号" prop="spec_no" align="left" width="150">
                <template slot-scope="scope">
                  <!-- <span>{{scope.row.spec_no}}</span> -->
                  <el-select v-trim v-model='scope.row.spec_no' filterable placeholder='原料编号' style="width: 100%;" popper-class="select-option" @change="((spec_no)=>{specNameChange(spec_no, scope.$index)})">
                    <el-option v-for="item in spec_name_list"  :key="item.spec_no" :label="item.spec_no" :value="item.spec_no">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="原料名" prop="spec_name" align="center">
                <template slot-scope="scope">
                  <el-select v-trim v-model='scope.row.spec_no' filterable placeholder='原料名' style="width: 100%;" popper-class="select-option" @change="((spec_no)=>{specNameChange(spec_no, scope.$index)})">
                    <el-option v-for="item in spec_name_list"  :key="item.spec_no" :label="item.spec_name" :value="item.spec_no">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="INCI名" prop="inci_list" align="center">
                <template slot-scope="scope">
                  <div v-for="(item,index) in scope.row.inci_list" :key="index">
                    <span>{{item.inci_name}}</span>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="比例" prop="spec_ratio" align="center" width="150">
                <template slot-scope="scope">
                 <el-input-number v-trim v-model="scope.row.spec_ratio" :max="100" label="比例"></el-input-number>
                </template>
              </el-table-column>
              <el-table-column label="属性" prop="nature" align="center" width="150" show-overflow-tooltip>
                <template slot-scope="scope">
                  <span>{{scope.row.nature}}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" prop="default_field_sort" width="100" align="center" v-if="isEditRecipe">
                <template slot-scope="scope">
                  <el-button type="danger" @click="handleDeleteMaterial(scope.row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="24" style="padding-top: 50px;" v-if="isEditRecipe">
            <el-button v-waves @click="handleAddRecipeProcess">+ 添加操作工艺</el-button>
          </el-col>
          <el-col :span="24" style="padding-top:20px;">
            <el-table key="1" :data="editRecipeFormdata.recipe_process" border fit highlight-current-row style="width: 100%;" >
              <el-table-column label="操作工艺" prop="process_title" align="center">
                <el-table-column label="标题" prop="process_title" align="left" width="200">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.process_title" placeholder="在此处输入标题"></el-input>
                  </template>
                </el-table-column>
                <el-table-column label="内容" prop="process_content" align="left">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.process_content" placeholder="在此处输入内容"></el-input>
                  </template>
                </el-table-column>
              </el-table-column>
              <el-table-column label="操作" prop="" width="100" align="center" v-if="isEditRecipe">
                <template slot-scope="scope">
                  <el-button type="danger" @click="handleDeleteRecipeProcess(scope.row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="24">
            <el-form-item label="上传工艺流程">
              <div>
                <UploadFile :files="editRecipeFormdata.process_image" :filenames="editRecipeFormdata.process_name" id="process_image_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changeProcessImage" @changeFileName="changeProcessImageName" :isAllow="isEditRecipe"></UploadFile>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding-top: 50px;" v-if="isEditRecipe">
            <el-button v-waves @click="handleAddRecipeItem">+ 添加检测项目</el-button>
          </el-col>
          <el-col :span="24" style="padding-top:20px;">
            <el-table key="1" :data="editRecipeFormdata.recipe_item" border fit highlight-current-row style="width: 100%;" >
              <el-table-column label="项目" prop="project" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.project" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="指标" prop="target" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.target" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="测定方法" prop="test_method" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.test_method" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="状态" prop="status" align="center">
                <template slot-scope="scope">
                  <!-- <el-input v-trim v-model="scope.row.status" placeholder=""></el-input> -->
                  <el-select v-trim v-model='scope.row.status' clearable placeholder='状态' style="width: 100%;" class="filter-item">
                    <el-option v-for="item in row_status_list" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="备注" prop="remark" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.remark" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="报告" prop="report" align="center">
                <template slot-scope="scope">
                  <a v-if="scope.row.report" :href="scope.row.report" target="_bank">
                   <svg-icon class-name="link" icon-class="link" />点击查看</a>
                </template>
              </el-table-column>
              <el-table-column label="操作" prop="" width="250" align="center" v-if="isEditRecipe">
                <template slot-scope="scope">
                  <el-button v-if="scope.row.is_base !== 1" type="danger" @click="handleDeleteRecipeItem(scope.row)">删除</el-button>
                  <el-button v-if="scope.row.can_upload_report == 1" @click="handleUploadRecipeItem(scope.row)">上传报告</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogEditRecipeVisible = false">取消</el-button>
        <el-button v-if="isEditRecipe" @click="submitApply(2)" :disabled="canSubmit">提交审核</el-button>
        <el-button v-if="isEditRecipe" type="primary" @click="submitApply('')" :disabled="canSubmit">保存配方</el-button>
        <el-button type="primary" v-if="!isEditRecipe" @click="submitEditRecipeExport()">下载配方</el-button>
        <el-button type="primary" v-show="!isEditRecipe" v-print="'#printEditRecipe'">打印配方</el-button>
      </div>
    </el-dialog>
    <!-- 导入配方原料 -->
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true">
      <el-form ref="send" :model="formdata1" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile :files="file_url" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 上传报告 -->
    <el-dialog title="上传" :visible.sync="dialogUploadReportVisible" :append-to-body="true">
      <el-form ref="send" :model="formdata2" label-position="left" label-width="180px">
        <el-form-item label="上传报告">
          <UploadFile :files="report_file_url" v-if="dialogUploadReportVisible" id="logo" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="1" :disabled='true' @changeFile="changeReportFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadReportVisible = false">取消</el-button>
        <el-button type="primary" @click="submitReportFile()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 打样单预览 -->
    <el-dialog title="打样单预览" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%" id="proofSheet">
          <el-form :model="formdata" :rules="rules" id="printMe" ref="ruleForm" label-width="200px" class="demo-ruleForm">
            <el-row>
              <el-col :span="12">
                <el-form-item label='产品名称' prop='goods_name'>
                  <el-input placeholder='产品名称'  v-trim v-model='formdata.goods_name'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='产品分类' prop='goods_type'>
                  <el-select v-trim v-model='formdata.goods_type' clearable placeholder='产品分类' style="width: 100%;" class="filter-item">
                    <el-option v-for="item in goods_type_list" :key="item.value" :label="item.name" :value="item.value">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='所属品牌' prop='brand_code'>
                  <el-select v-trim v-model='formdata.brand_code' clearable filterable placeholder='所属品牌' style="width: 100%;" class="filter-item">
                    <el-option v-for="item in brand_code_list" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='产品适用范围' prop='indications'>
                  <el-input placeholder='请输入产品适用范围，如全脸适用'  v-trim v-model='formdata.indications'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='是否为特殊化妆品' prop='special'>
                  <el-select v-trim v-model='formdata.special' clearable placeholder='商品是否为特殊化妆品' style="width: 100%;" class="filter-item">
                    <el-option v-for="item in special_list" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='期望交付时间' prop='expected_delivery_time'>
                  <el-date-picker type="date" placeholder='期望交付时间'  v-trim v-model='formdata.expected_delivery_time'  value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='净含量' prop='net_content'>
                  <el-input placeholder='净含量'  v-trim v-model='formdata.net_content'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='期望料体成本（元/公斤）' prop='cost'>
                  <el-input placeholder='期望料体成本（元/公斤）'  v-trim v-model='formdata.cost'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='香型/香精' prop='essence'>
                  <el-input placeholder='请输入产品的香型/香精，如：清新薄荷/草本'  v-trim v-model='formdata.essence'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='限制使用成份' prop='limit_using_component'>
                  <el-input placeholder='请输入产品的使用成份，如：防腐剂的选择'  v-trim v-model='formdata.limit_using_component'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='预计上市时间' prop='expected_market_time'>
                  <el-date-picker type="date" placeholder='预计上市时间'  v-trim v-model='formdata.expected_market_time'  value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='符合法规范围' prop='standard'>
                  <el-input placeholder='请输入产品的法规范围，如：欧盟'  v-trim v-model='formdata.standard'></el-input>
                </el-form-item>
              </el-col>
              <!-- <el-col :span="8">
                <el-form-item label='审核人' prop='auditor'>
                  <el-select v-trim v-model='formdata.auditor' clearable filterable placeholder='审核人' style="width: 100%;" class="filter-item">
                    <el-option v-for="item in auditor_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col> -->
              <el-col :span="24">
                <el-form-item label='需要完成内容'>
                  <el-checkbox v-trim v-model='formdata.arrange' true-label='1' false-label='0'>成分表整理</el-checkbox>
                  <el-checkbox v-trim v-model='formdata.stability_test' true-label='1' false-label='0'>配方稳定性测试</el-checkbox>
                  <el-checkbox v-trim v-model='formdata.antiseptic_test' true-label='1' false-label='0'>防腐挑战测试（第三方）</el-checkbox>
                  <el-input placeholder='其他完成内容'  v-trim v-model='formdata.other_content' style="display:inline-block; width:250px;"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='产品描述' prop='description'>
                  <el-input type="textarea" :rows="6" placeholder='请输入产品的肤感质地等/市场宣称，如：1、平衡肌肤（控油但有保湿力）2、乳液质地，流动性好 3、清爽不粘腻，易吸收4、油性肌肤涂抹后有可感知的控油功效，黑头/毛孔/闭口/粗糙/油脂/粉刺/痘痘等问题肌肤在使用28天有可感知的缓解'  v-trim v-model='formdata.description'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='功效成份' prop='functional_component'>
                  <el-input type="textarea" :rows="6" placeholder='请输入产品的功效成份，如：薄荷醇+海水+康复利 （其余系列成分可选，如：6%三种果酸+杜松纯露等）' v-trim v-model='formdata.functional_component'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24"><el-divider></el-divider></el-col>
              <el-col :span="24"><h3>对标产品</h3></el-col>
              
              <el-col :span="12">
                <el-form-item label='产品名称' prop='contrast_goods.contrast_goods_name'>
                  <el-input placeholder='产品名称'  v-trim v-model='formdata.contrast_goods.contrast_goods_name'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='配方'>
                  <el-input placeholder='配方'  v-trim v-model='formdata.contrast_goods.formula'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label='想要的对标产品属性(肤感)' prop='contrast_goods.want_attribute'>
                  <el-input placeholder='想要的对标产品属性(肤感)' v-trim v-model='formdata.contrast_goods.want_attribute'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label=' 放弃的对标产品属性(肤感)' prop='contrast_goods.waive_attribute'>
                  <el-input placeholder=' 放弃的对标产品属性(肤感)' v-trim v-model='formdata.contrast_goods.waive_attribute'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="产品图片">
                  <div>
                    <UploadFile :files="formdata.contrast_goods.image" :filenames="contrast_goods_name" id="contrast_goods_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changeGoods" @changeFileName="changeGoodsName" :isAllow="!isPreview"></UploadFile>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24"><el-divider></el-divider></el-col>
              <el-col :span="24"><h3>包材</h3></el-col>
              
              <el-col :span="24">
                <el-form-item label='对标包材' prop='contrast_goods.package'>
                  <el-input placeholder='请输入对标的包材，如: 棕色玻璃瓶(可能会没有压泵）' v-trim v-model='formdata.contrast_goods.package'></el-input>
                  <UploadFile :files="formdata.contrast_goods.package_image" :filenames="contrast_package_name" id="contrast_package_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changePackage" @changeFileName="changePackageName" :isAllow="!isPreview"></UploadFile>
                </el-form-item>
              </el-col>
            </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitExport()">下载打样单</el-button>
        <el-button type="primary" v-print="'#printMe'">打印打样单</el-button>
      </div>
    </el-dialog>
    <!-- 审核 -->
    <el-dialog title="审核配方" :visible.sync="dialogAuditFormVisible" :append-to-body="true" width="500px" >
      <el-form :model="auditFormdata" :rules="auditRules" ref="auditRuleForm" label-width="100px">
        <el-form-item label='审核状态' prop='submit_type'>
          <el-select v-trim v-model='auditFormdata.submit_type' filterable placeholder='审核状态' class="filter-item">
            <el-option v-for="item in audit_list" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="auditFormdata.submit_type == 0" label='驳回理由' prop='reason'>
          <el-input type="textarea" :rows="3" v-trim v-model="auditFormdata.reason" placeholder="请输入驳回理由"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
          <el-button @click="dialogAuditFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitAuditApply('auditRuleForm')">保存</el-button>
        </div>
    </el-dialog>
    <!-- 接收打样单 -->
    <el-dialog title="接收打样单" :visible.sync="dialogReceiveDesignFormVisible" :append-to-body="true" width="500px" >
      <el-form :model="ReceiveDesignFormdata" :rules="ReceiveDesignRules" ref="ReceiveDesignRuleForm" label-width="150px">
        <el-form-item label='接收状态' prop='submit_type'>
          <el-select v-trim v-model='ReceiveDesignFormdata.submit_type' filterable placeholder='接收状态' class="filter-item">
            <el-option v-for="item in audit_list" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label='预计出样时间' prop='expected_out_design_time' v-if="ReceiveDesignFormdata.submit_type == 1">
          <el-date-picker type="date" placeholder="预计出样时间" :clearable="false" v-trim v-model='ReceiveDesignFormdata.expected_out_design_time' value-format="yyyy-MM-dd" style="width:200px" class="filter-item" ></el-date-picker>
        </el-form-item>
        <el-form-item label='研发人员' prop='designers' v-if="ReceiveDesignFormdata.submit_type == 1">
          <el-select v-trim v-model='ReceiveDesignFormdata.designers' filterable placeholder='研发人员' class="filter-item">
            <el-option v-for="item in designers_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="ReceiveDesignFormdata.submit_type == 0" label='驳回理由' prop='reason'>
          <el-input type="textarea" :rows="3" v-trim v-model="ReceiveDesignFormdata.reason" placeholder="请输入驳回理由"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
          <el-button @click="dialogReceiveDesignFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitReceiveDesignApply()">保存</el-button>
        </div>
    </el-dialog>
    <!-- 交付样品 -->
    <el-dialog title="交付样品" :visible.sync="dialogDeliverySamplesFormVisible" :append-to-body="true" width="500px" >
      <el-form :model="DeliverySamplesFormdata" :rules="DeliverySamplesRules" ref="DeliverySamplesRuleForm" label-width="100px">
        <el-form-item label='样品说明' prop='submit_type'>
          <el-input type="textarea" :rows="3" v-trim v-model="DeliverySamplesFormdata.sample_describe" placeholder="请输入样品数量和样品编号等其他说明"></el-input>
        </el-form-item>
        <el-form-item label='上传配方' prop='reason'>
          <UploadFile :files="DeliverySamplesFormdata.recipe_url" :filenames="DeliverySamplesFormdata.filenames" id="contrast_goods_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changeDeliverySamples" @changeFileName="changeDeliverySamplesName"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
          <el-button @click="dialogDeliverySamplesFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitDeliverySamplesApply('DeliverySamplesRuleForm')">保存</el-button>
        </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetBaseDataByCondition, GetBrandList } from "@/api/common";
import { GetUserList } from "@/api/system";
import { GetProjectNo, GetGoodsName, GetDrawDesignByCondition, GetDrawDesignByConditionByDevelop, SubmitAudit, SampleFeedback, GetDrawDesignStatus, AuditRecipeByXarky, AuditRecipeByDevelop, ReceiveDrawDesign, GetDrawDesignDeveloper, SubmitRecipeAudit, DeliverySamples, GetDrawDesignCreater, GetDrawDesignAuditor, GetRecipeByDesignId, GetAllMaterialGoods, GetMaterialDetailBySpecNo, ImportRecipeMaterial, SaveRecipe, GetRecipeAuditor } from "@/api/ownbrand";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "DevProofSheet",
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      _index: 0,
      listLoading: true, //加载loading
      isPreview: false, // 是否预览
      isEditAudit: false, // 是否为编辑中的审核
      isEditRecipe: true, // 是否为配方编辑
      DrawDesignStatus_loading: true, // 流转详情
      editRecipeLoading: false, // 编辑配方
      exampleFile: process.env.BASE_Download_API + "Templates/导入配方原料模板.xlsx",
      cdnUrl: process.env.BASE_CDN_API,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      }, //搜索条件
      list: [], 
      activeTableRow: {},
      type: "新增",
      dialogFormVisible: false,
      dialogAuditFormVisible: false,
      dialogReceiveDesignFormVisible: false,
      dialogDeliverySamplesFormVisible: false,
      dialogEditRecipeVisible: false,
      dialogUploadVisible: false,
      dialogUploadReportVisible: false,
      formdata: { // 新增编辑data
        arrange: "1",
        stability_test: "1",
        antiseptic_test: "1",
        contrast_goods: {
          package_image: "",
          image: ""
        }
      },
      formdata1: {},
      formdata2: {},
      rules: {
        goods_name: [
          { required: true, message: "请填写产品名称", trigger: "blur" }
        ],
        goods_type: [
          { required: true, message: "请填写产品分类", trigger: "change" }
        ],
        brand_code: [
          { required: true, message: "请填写产品品牌", trigger: "change" }
        ],
        expected_market_time: [
          { required: true, message: "请填写预计上市时间", trigger: "change" }
        ],
        standard: [
          { required: true, message: "请填写符合法规范围", trigger: "blur" }
        ],
        // auditor: [
        //   { required: true, message: "请填写审核人", trigger: "change" }
        // ]
      },
      editRecipeFormdata: {},
      editRecipeRules: {
        goods_type: [
          { required: true, message: "请填选择产品类目", trigger: "change" }
        ],
        recipe_name: [
          { required: true, message: "请填写配方名", trigger: "blur" }
        ],
        sample_no: [
          { required: true, message: "请填写样品编号", trigger: "blur" }
        ]
        // auditor: [
        //   { required: true, message: "请填写审核人", trigger: "change" }
        // ]
      },
      project_no_list: [],
      goods_name_list: [],
      status_list: [],
      brand_code_list: [],
      goods_type_list: [],
      create_user_list: [],
      auditor_list: [],
      designers_list: [],
      draw_designStatus_list: [],
      spec_name_list: [],
      recipe_auditor_list: [],
      special_list: [
        {label: "是", value: 1},
        {label: "否", value: 0},
      ],
      audit_list: [
        {label: "通过", value: 1},
        {label: "驳回", value: 0},
      ],
      row_status_list: [
        {label: "通过", value: "通过"},
        {label: "不通过", value: "不通过"},
      ],
      auditFormdata: { // 审核data
        submit_type: 1
      },
      auditRules: {},
      ReceiveDesignFormdata: {},
      ReceiveDesignRules: {
        expected_out_design_time: [
          { required: true, message: "请选择预计出样时间", trigger: "blur" }
        ],
        designers: [
          { required: true, message: "请选择研发人员", trigger: "change" }
        ]
      },
      DeliverySamplesFormdata: {},
      DeliverySamplesRules: {},
      contrast_goods_name: "",
      contrast_package_name: "",
      file_url: "",
      report_file_url: "",
      canSubmit: false
    };
  },
 mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    checkPermissionByMeta,
    // 获取列表
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({},this.listQuery);
      if(typeof listQuery.special === "undefined" || listQuery.special === "") listQuery.special = -1;
      GetDrawDesignByConditionByDevelop(listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) { 
          this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      // 项目编号
      GetProjectNo().then(response => {
        if (response.data.res_status_code == 0) {
          this.project_no_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 商品名称
      GetGoodsName().then(response => {
        if (response.data.res_status_code == 0) {
          this.goods_name_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 样品状态
      GetBaseDataByCondition({code_type: "draw_design_sample_status"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.status_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 品牌
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_code_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 商品分类
      GetBaseDataByCondition({code_type: "draw_design_product_type"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.goods_type_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetDrawDesignCreater().then(response => {
        if (response.data.res_status_code == 0) {
          this.create_user_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 打样单审核人
      GetDrawDesignAuditor().then(response => {
        if (response.data.res_status_code == 0) {
          this.auditor_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 编辑配方审核人
      GetRecipeAuditor().then(response => {
        if (response.data.res_status_code == 0) {
          this.recipe_auditor_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 研发人
      GetDrawDesignDeveloper().then(response => {
        if (response.data.res_status_code == 0) {
          this.designers_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 原料名
      GetAllMaterialGoods().then(response => {
        if (response.data.res_status_code == 0) {
          this.spec_name_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    changeGoods(i) {
      this.formdata.contrast_goods.image = i;
    },
    changeGoodsName(i) {
      this.contrast_goods_name = i;
    },
    changePackage(i) {
      this.formdata.contrast_goods.package_image = i;
    },
    changePackageName(i) {
      this.contrast_package_name = i;
    },
    changeDeliverySamples(i) {
      this.DeliverySamplesFormdata.recipe_url = i;
    },
    changeDeliverySamplesName(i) {
      this.DeliverySamplesFormdata.filenames = i;
    },
    // 编辑配方
    handleEdit() {
      this.dialogEditRecipeVisible = true;
      this.editRecipeLoading = true;
      this.canSubmit = false;
      GetRecipeByDesignId({ design_id: this.activeTableRow.id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.editRecipeLoading = false;
          this.isEditRecipe = true;
          this.$nextTick(() => {
            this.$refs["editRecipeRuleForm"].resetFields();
            this.editRecipeFormdata = response.data.res_content;
            if(this.editRecipeFormdata.auditor == 0) this.editRecipeFormdata.auditor = '';
            this.editRecipeFormdata.recipe_item.forEach(item =>{
              if(item.report!==null && item.report!=="") {
                item.report = this.cdnUrl + item.report;
              }
            })
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    // 预览配方
    handleShowRecipePreview() {
      this.dialogEditRecipeVisible = true;
      this.editRecipeLoading = true;
      GetRecipeByDesignId({ design_id: this.activeTableRow.id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.editRecipeFormdata = response.data.res_content;
          if(this.editRecipeFormdata.auditor == 0) this.editRecipeFormdata.auditor = '';
          this.editRecipeFormdata.recipe_item.forEach(item =>{
            if(item.report!==null && item.report!=="") {
              item.report = this.cdnUrl + item.report;
            }
          })
          this.isEditRecipe = false;
          this.editRecipeLoading = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    // 提交
    submitApply(type) {
      this.$refs["editRecipeRuleForm"].validate(valid => {
        if (valid) {
          let spec_ratio = 0;
          this.editRecipeFormdata.recipe_material.forEach(item => {
            spec_ratio += (item.spec_ratio * 100000)
          })
         
          spec_ratio = spec_ratio/100000;
          if(spec_ratio != 100) {
            return this.$message({
              type: "error",
              message: "原料总比例非100%，请修改后再次提交"
            });
          }
          this.editRecipeFormdata.recipe_item.forEach(item =>{
            let urlIndex = item.report.indexOf("cn");
            item.report = item.report.substring(urlIndex + 2, item.report.length);
          })
          this.editRecipeFormdata.type = type;
          this.canSubmit = true;
          this.editRecipeLoading = true;
          SaveRecipe(this.editRecipeFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogEditRecipeVisible = false;
              this.canSubmit = false;
              this.editRecipeLoading = false;
              this.getList();
            } else {
              this.canSubmit = false;
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
        } else {
          return false;
        }
      });
    },
    // 下载配方
    submitEditRecipeExport() {
      GetRecipeByDesignId({design_id:this.activeTableRow.id, export_excel:1}).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 添加配方原料
    handleAddMaterial() {
      this.editRecipeFormdata.recipe_material.push(
      { 
        item: "",
        index: "",
        spec_no: "",
        spec_name: "",
        spec_ratio: "",
        nature: "",
        inci_list: []
      })
    },
    // 导入原料
    handleImportMaterial() {
      this.dialogUploadVisible = true;
      this.file_url = ""
    },
    changeFile(i) {
      this.file_url = i;
    },
    // 导入原料提交
    submitFile() {
      ImportRecipeMaterial({ "file_path": this.file_url }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "导入成功"
          });
          this.dialogUploadVisible = false;
          this.editRecipeFormdata.recipe_material.push(...response.data.res_content)
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 删除配方原料
    handleDeleteMaterial(item) {
      let index = this.editRecipeFormdata.recipe_material.indexOf(item)
      if (index !== -1) {
          this.editRecipeFormdata.recipe_material.splice(index, 1)
      }
    },
    // 原料名下拉
    specNameChange(spec_no,index) {
      GetMaterialDetailBySpecNo({ spec_no: spec_no }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set( this.editRecipeFormdata.recipe_material[index], "spec_no", response.data.res_content.spec_no )
          this.$set( this.editRecipeFormdata.recipe_material[index], "inci_list", response.data.res_content.inci_list )
          this.$set( this.editRecipeFormdata.recipe_material[index], "nature", response.data.res_content.nature )
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    // 添加操作工艺
    handleAddRecipeProcess() {
      this.editRecipeFormdata.recipe_process.push(
      { 
        process_title: "",
        process_content: ""
      })
    },
    // 删除操作工艺
    handleDeleteRecipeProcess(item) {
      let index = this.editRecipeFormdata.recipe_process.indexOf(item)
      if (index !== -1) {
          this.editRecipeFormdata.recipe_process.splice(index, 1)
      }
    },
    // 上传工艺流程图
    changeProcessImage(i) {
      this.editRecipeFormdata.process_image = i;
    },
    changeProcessImageName(i) {
      this.editRecipeFormdata.process_name = i;
    },
    // 添加检测项目
    handleAddRecipeItem() {
      this.editRecipeFormdata.recipe_item.push(
        { 
          project: "",
          target: "",
          test_method: "",
          status: "",
          remark: "",
          report: "",
          can_upload_report: 1
        })
    },
    // 删除检测项目
    handleDeleteRecipeItem(item) {
      let index = this.editRecipeFormdata.recipe_item.indexOf(item)
      if (index !== -1) {
          this.editRecipeFormdata.recipe_item.splice(index, 1)
      }
    },
    // 上传报告
    handleUploadRecipeItem(item) {
      this._index = this.editRecipeFormdata.recipe_item.indexOf(item);
      if (this._index !== -1) {
        this.report_file_url = "";
        this.dialogUploadReportVisible = true;
      }
    },
    changeReportFile(i) {
      this.report_file_url = i;
    },
    submitReportFile() {
      this.dialogUploadReportVisible = false;
      this.editRecipeFormdata.recipe_item[this._index].report = this.cdnUrl + this.report_file_url;
    },
    count(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return ((prev*100000) + (curr*100000))/100000;
        } else {
          return prev;
        }
      }, 0);
    },
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values['spec_ratio'] = data.map(item => Number(item['spec_ratio']));
      columns.forEach((column, index) => {
        if (index === 0) {
        sums[index] = '合计：';
              return;
        }
        switch (column.property) {
        case 'spec_ratio':
            sums[index] = this.count(values['spec_ratio']);
            sums[index] = this.amountFormat(sums[index]);

            break;    
        default:
            sums[index] = "";
            break;
        }
      })
      return sums;
    },
    // 打样单预览
    handleProofingPreview() {
      this.formdata = Object.assign({},this.activeTableRow);
      if(!this.formdata.contrast_goods) this.formdata.contrast_goods = {};
      this.formdata.goods_type = this.formdata.goods_type.toString();
      this.formdata.arrange = this.formdata.arrange.toString();
      this.formdata.stability_test = this.formdata.stability_test.toString();
      this.formdata.antiseptic_test = this.formdata.antiseptic_test.toString();
      this.dialogFormVisible = true;
      this.isPreview = true;
      this.type = "预览";
    },
    // 审核
    handleAuditRecipe() {
      this.dialogAuditFormVisible = true;
      this.isEditAudit = false;
      this.$nextTick(() => {
        this.auditFormdata = Object.assign({submit_type: 1}, {});
        this.$refs["auditRuleForm"].resetFields();
      })
    },
    // 审核提交
    submitAuditApply(auditType) {
      let auditFormdata = {};
      auditFormdata = Object.assign({}, this.auditFormdata);
        auditFormdata.design_id = this.activeTableRow.id;
        AuditRecipeByDevelop(auditFormdata).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "审核成功"
            });
            this.dialogAuditFormVisible = false;
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        })
    },
    // 接受打样单
    handleReceiveDesign() {
      this.dialogReceiveDesignFormVisible = true;
      this.$nextTick(() => {
        this.ReceiveDesignFormdata = Object.assign({submit_type: 1, designers: 985}, {}); // 默认研发人员
        this.$refs["ReceiveDesignRuleForm"].resetFields();
      })
    },
    // 接受打样单提交
    submitReceiveDesignApply() {
      this.$refs["ReceiveDesignRuleForm"].validate(valid => {
        if (valid) {
          let ReceiveDesignFormdata = {};
          ReceiveDesignFormdata = Object.assign({}, this.ReceiveDesignFormdata);
          ReceiveDesignFormdata.design_id = this.activeTableRow.id;
          ReceiveDrawDesign(ReceiveDesignFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "审核成功"
              });
              this.dialogReceiveDesignFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
        } else {
          return false;
        }
      });
    },
    // 提交配方审核
    handleSubmitRecipe() {
      this.$confirm("配方确定提交审核吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
      .then(() => {
        SubmitRecipeAudit({design_id: this.activeTableRow.id}).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
                  type: "success",
                  message: "提交审核成功"
                });
                this.getList();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        })
      })
      .catch(() => {
        this.$message({
          type: "info",
          message: "已取消操作"
        });
      });
    },
    // 交付样品
    handleDeliverySamples() {
      this.dialogDeliverySamplesFormVisible = true;
      this.$nextTick(() => {
        this.DeliverySamplesFormdata = Object.assign({}, {});
        this.$refs["DeliverySamplesRuleForm"].resetFields();
      })
    },
    // 交付样品提交
    submitDeliverySamplesApply() {
      this.$refs["DeliverySamplesRuleForm"].validate(valid => {
        if (valid) {
          let DeliverySamplesFormdata = {};
          DeliverySamplesFormdata = Object.assign({}, this.DeliverySamplesFormdata);
          DeliverySamplesFormdata.design_id = this.activeTableRow.id;
          DeliverySamples(DeliverySamplesFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogDeliverySamplesFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
        } else {
          return false;
        }
      });
    },
    // 打印
    submitPrint() {
      let printHtml = document.getElementById("ruleForm").innerHTML;
      let wind = window.open("",'newwindow', 'height=1000, width=1000, top=0, left=0, toolbar=no, menubar=no, scrollbars=no, resizable=no,location=n o, status=no');
      wind.document.body.innerHTML = printHtml;
      wind.print();
      return false; 
    },
    // 下载打样单
    submitExport() {
      GetDrawDesignByCondition({id:this.formdata.id, export_excel:1}).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 获取流转详情
    handleGetDrawDesignStatus(row) {
      this.DrawDesignStatus_loading = true;
      GetDrawDesignStatus({ design_id: row.id, type: 1 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.DrawDesignStatus_loading = false;
          this.draw_designStatus_list = response.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == 'expected_out_design_time') return parseTime(row.expected_out_design_time,"{y}-{m}-{d}");
      if (column.property == 'create_time') return parseTime(row.create_time,"{y}-{m}-{d}");
      if (column.property == 'expected_delivery_time') return parseTime(row.expected_delivery_time,"{y}-{m}-{d}");
      if (column.property == 'expected_market_time') return parseTime(row.expected_market_time,"{y}-{m}-{d}");
      if (column === "description") return parseTime(row);
      if(column.property == 'update_time') return parseTime(row.update_time);
    },
    amountFormat
  }
};
</script>

<style lang="scss" scope>
.el-table{
  overflow:visible !important;
}
.select-option{
  width: 900px;
  height: auto;
  display: inline-block;
  li {
    height: auto;
    span {
      width: 100%;
      height: auto;
      display: inline-block;
      white-space:pre-wrap;
      word-break: break-all;
      overflow: hidden
    }
  }
}
</style>