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
      <el-select v-trim v-model='listQuery.status' clearable filterable placeholder=' 状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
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
      <el-select v-trim v-model='listQuery.create_user_id' clearable filterable placeholder=' 申请人' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in create_user_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" v-show="checkPermissionByMeta('addProofSheet',this.$route.meta.page_functions)=='9'" icon="el-icon-plus" @click="handleAdd">新增打样单</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" :row-style="{height: '55px'}" header-cell-class-name="headerstyle">
      <el-table-column label='项目编号' sortable="custom" prop='project_no' width="150" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.project_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='品牌' sortable="custom" prop='brand_name' width="120" align="left">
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
        <el-dropdown-item size="mini" icon="el-icon-edit" v-show="activeTableRow.show_edit" @click.native="handleEdit()">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" v-show="activeTableRow.show_deleted" @click.native="handleDelete()">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-show="activeTableRow.show_submit_audit" icon="el-icon-edit" @click.native="handleSubmitAudit()">
          <span>提交审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-show="activeTableRow.show_audit" icon="el-icon-edit" @click.native="handleAudit()">
          <span>打样单审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-show="activeTableRow.show_sample_feedback" icon="el-icon-edit" @click.native="handleSampleFeedback()">
          <span>样品反馈</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-show="activeTableRow.show_sample_sure" icon="el-icon-edit" @click.native="handleSampleSure()">
          <span>样品确认</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-show="activeTableRow.show_related_goods" icon="el-icon-link" @click.native="handleRelatedGoods()">
          <span>关联商品</span>
        </el-dropdown-item>
        <!-- 主管审核 -->
        <el-dropdown-item size="mini" v-show="activeTableRow.show_audit_recipe_by_bussiness" icon="el-icon-edit" @click.native="handleRecipeByBussiness()">
          <span>配方审核</span>
        </el-dropdown-item>
        <!-- xarky审核 -->
        <el-dropdown-item size="mini" v-show="activeTableRow.show_audit_recipe_by_xarky" icon="el-icon-edit" @click.native="handleAuditRecipeByXarky()">
          <span>配方审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleProofingPreview()">
          <span>打样单预览</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" v-show="activeTableRow.show_recipe_preview" icon="el-icon-view" @click.native="handleShowRecipePreview()">
          <span>配方预览</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增/编辑/预览 -->
    <el-dialog :title="type" top="1vh" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%" id="proofSheet">
      <!--  :disabled="isPreview" -->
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
                <el-form-item label='产品名称'>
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
              
              <el-col :span="16">
                <el-form-item label='对标包材' prop='contrast_goods.package'>
                  <el-input placeholder='请输入对标的包材，如: 棕色玻璃瓶(可能会没有压泵）' v-trim v-model='formdata.contrast_goods.package'></el-input>
                  <UploadFile :files="formdata.contrast_goods.package_image" :filenames="contrast_package_name" id="contrast_package_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changePackage" @changeFileName="changePackageName" :isAllow="!isPreview"></UploadFile>
                </el-form-item>
              </el-col>
            </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" v-if="!isPreview && (type == '新增' || this.formdata.show_submit_audit)" @click="submitApply(2)">提交审核</el-button>
        <el-button type="primary" v-if="!isPreview && this.formdata.show_audit" @click="submitApply(3)">审核</el-button>
        <el-button type="primary" v-if="!isPreview" @click="submitApply('')">保存</el-button>
        <el-button type="primary" v-if="isPreview" @click="submitExport()">下载打样单</el-button>
        <el-button type="primary" v-show="isPreview" v-print="'#printMe'">打印打样单</el-button>
      </div>
    </el-dialog>
    <!-- 预览配方 -->
    <el-dialog title="配方预览" :visible.sync="dialogEditRecipeVisible" :append-to-body="true" width="80%" id="proofSheet">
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
              <el-input placeholder='配方名'  v-trim v-model='editRecipeFormdata.recipe_name'></el-input>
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
                <el-option v-for="item in auditor_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col> -->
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
              <el-table-column label="原料编号" prop="spec_no" align="left" width="100">
                <template slot-scope="scope">
                  <span>{{scope.row.spec_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label="原料名" prop="spec_name" align="center">
                <template slot-scope="scope">
                  <el-select v-trim v-model='scope.row.spec_no' placeholder='原料名' style="width: 100%;" @change="((spec_no)=>{specNameChange(spec_no, scope.$index)})">
                    <el-option v-for="item in spec_name_list"  :key="item.spec_no" :label="item.spec_name" :value="item.spec_no">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="INCI名" prop="inci_list" align="center">
                <template slot-scope="scope">
                  <div v-for="(item,index) in scope.row.inci_list" :key="index">
                    <span>{{item.inci_name}}</span><br>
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
            </el-table>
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
            </el-table>
          </el-col>
          <el-col :span="24">
            <el-form-item label="工艺流程">
              <div>
                <UploadFile :files="editRecipeFormdata.process_image" :filenames="editRecipeFormdata.process_name" id="process_image_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changeProcessImage" @changeFileName="changeProcessImageName" :isAllow="false"></UploadFile>
              </div>
            </el-form-item>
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
                  <el-input v-trim v-model="scope.row.status" placeholder=""></el-input>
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
            </el-table>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogEditRecipeVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEditRecipeExport()">下载配方</el-button>
        <el-button type="primary" v-print="'#printEditRecipe'">打印配方</el-button>
      </div>
    </el-dialog>
    <!-- 审核 -->
    <el-dialog title="审核" :visible.sync="dialogAuditFormVisible" :append-to-body="true" width="500px" >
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
    <!-- 样品反馈 -->
    <el-dialog title="样品反馈" :visible.sync="dialogSampleFeedbackFormVisible" :append-to-body="true" width="500px" >
      <el-form :model="SampleFeedbackFormdata" :rules="SampleFeedbackRules" ref="SampleFeedbackRuleForm" label-width="100px">
        <el-form-item label='样品反馈' prop='sample_feedback'>
          <el-input type="textarea" :rows="3" v-trim v-model="SampleFeedbackFormdata.sample_feedback" placeholder="请输入反馈"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
          <el-button @click="dialogSampleFeedbackFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitSampleFeedbackApply('SampleFeedbackRuleForm')">保存</el-button>
        </div>
    </el-dialog>
    <!-- 样品确认 -->
    <el-dialog title="样品确认" :visible.sync="dialogSampleSureFormVisible" :append-to-body="true" width="500px" >
      <el-form :model="SampleSureFormdata" :rules="SampleSureRules" ref="SampleSureRuleForm" label-width="100px">
        <el-form-item label='' prop='sample_feedback'>
          <el-input type="textarea" :rows="3" v-trim v-model="SampleSureFormdata.sample_feedback" placeholder="样品通过/驳回前，请输入说明"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
          <el-button type="danger" @click="submitSampleSureApply(0)">驳回</el-button>
          <el-button type="primary" @click="submitSampleSureApply(1)">通过</el-button>
        </div>
    </el-dialog>
    <!-- 关联商品 -->
    <el-dialog title="关联商品" :visible.sync="dialogRelatedGoodsFormVisible" :append-to-body="true" width="1100" >
      <el-form :model="RelatedGoodsFormdata" :rules="RelatedGoodsRules" ref="RelatedGoodsRuleForm" label-width="100px">
        <el-row>
          <el-col :span="12">
            <el-form-item label='配方编号' prop='recipe_no'>
              <el-input v-trim v-model="RelatedGoodsFormdata.recipe_no" placeholder="请输入配方编号" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='配方名称' prop='recipe_name'>
              <el-input v-trim v-model="RelatedGoodsFormdata.recipe_name" placeholder="请输入配方名称" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-for="(item, index) in RelatedGoodsFormdata.batch_list" :key="index">
          <el-col :span="7">
            <el-form-item label='商品编号' :prop="'batch_list.' + index +'.goods_no'" :rules="RelatedGoodsRules.goods_no">
              <el-input v-trim v-model="item.goods_no " placeholder="请输入商品编号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label='批次号' :prop="'batch_list.' + index +'.batch_no'" :rules="RelatedGoodsRules.batch_no">
              <el-input v-trim v-model="item.batch_no" placeholder="请输入批次号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label='生产数量' :prop="'batch_list.' + index +'.batch_num'" :rules="RelatedGoodsRules.batch_num">
              <el-input v-trim v-model="item.batch_num " placeholder="请输入生产数量"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="3" style="padding-left:10px;">
            <el-button size="mini" type="primary" @click="handleAddRow()">+</el-button>
            <el-button v-if="RelatedGoodsFormdata.batch_list.length > 1" size="mini" type="danger" @click="handleDelRow(item, index)">-</el-button>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
          <el-button @click="dialogRelatedGoodsFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitRelatedGoodsApply('RelatedGoodsRuleForm')">保存</el-button>
        </div>
    </el-dialog>
    <!-- 主管配方审核 -->
    <el-dialog title="配方审核" :visible.sync="dialogRecipeByBussinessFormVisible" :append-to-body="true" width="500px" >
      <el-form :model="RecipeByBussinessFormdata" :rules="RecipeByBussinessRules" ref="RecipeByBussinessRuleForm" label-width="100px">
        <el-form-item label='配方审核' prop='submit_type'>
          <el-select v-trim v-model='RecipeByBussinessFormdata.submit_type' filterable placeholder='审核状态' class="filter-item">
            <el-option v-for="item in audit_list" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="RecipeByBussinessFormdata.submit_type == 0" label='驳回理由' prop='reason'>
          <el-input type="textarea" :rows="3" v-trim v-model="RecipeByBussinessFormdata.reason" placeholder="请输入驳回理由"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogRecipeByBussinessFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitRecipeByBussiness('RecipeByBussinessRuleForm')">保存</el-button>
      </div>
    </el-dialog>
    <!-- 主管Xarky配方审核 -->
    <el-dialog title="配方审核" :visible.sync="dialogAuditRecipeByXarkyFormVisible" :append-to-body="true" width="500px" >
      <el-form :model="AuditRecipeByXarkyFormdata" :rules="AuditRecipeByXarkyRules" ref="AuditRecipeByXarkyRuleForm" label-width="100px">
        <el-form-item label='配方审核' prop='submit_type'>
          <el-select v-trim v-model='AuditRecipeByXarkyFormdata.submit_type' filterable placeholder='审核状态' class="filter-item">
            <el-option v-for="item in audit_list" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="AuditRecipeByXarkyFormdata.submit_type == 0" label='驳回理由' prop='reason'>
          <el-input type="textarea" :rows="3" v-trim v-model="AuditRecipeByXarkyFormdata.reason" placeholder="请输入驳回理由"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAuditRecipeByXarkyFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAuditRecipeByXarky('AuditRecipeByXarkyRuleForm')">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetBaseDataByCondition, GetBrandList } from "@/api/common";
import { GetUserList } from "@/api/system";
import { GetProjectNo, GetGoodsName, GetDrawDesignByCondition, AddDrawDesign, EditDrawDesign, SubmitAudit, AuditDrawDesignByBusiness, SampleFeedback, SampleConfirmation, GetDrawDesignStatus, AuditRecipeByBusiness, AuditRecipeByXarky, GetDrawDesignCreater, GetDrawDesignAuditor, RelatedGoodsForRecipe, GetDrawDesignByConditionByDevelop, GetRecipeByDesignId, GetAllMaterialGoods, DelDrawDesign, GetAllBatchByRecipeId } from "@/api/ownbrand";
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
      listLoading: true, //加载loading
      isPreview: false, // 是否预览
      isEditAudit: false, // 是否为编辑中的审核
      DrawDesignStatus_loading: true, // 流转详情
      editRecipeLoading: true, // 配方预览
      cdnUrl:process.env.BASE_CDN_API,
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
      dialogSampleFeedbackFormVisible: false,
      dialogSampleSureFormVisible: false,
      dialogRelatedGoodsFormVisible: false,
      dialogRecipeByBussinessFormVisible: false,
      dialogAuditRecipeByXarkyFormVisible: false,
      dialogEditRecipeVisible: false,
      formdata: { // 新增编辑data
        arrange: "1",
        stability_test: "1",
        antiseptic_test: "1",
        contrast_goods: {
          package_image: "",
          image: ""
        }
      },
      editRecipeFormdata: {},
      editRecipeRules: {},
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
        expected_delivery_time: [
          { required: true, message: "请填选择期望交付时间", trigger: "blur" }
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
      draw_designStatus_list: [],
      spec_name_list: [],
      special_list: [
        {label: "是", value: 1},
        {label: "否", value: 0},
      ],
      audit_list: [
        {label: "通过", value: 1},
        {label: "驳回", value: 0},
      ],
      auditFormdata: { // 审核data
        submit_type: 1
      },
      auditRules: {},
      SampleFeedbackFormdata: {},
      SampleFeedbackRules: {
        sample_feedback: [
          { required: true, message: "请填写反馈内容", trigger: "blur" }
        ]
      },
      SampleSureFormdata: {},
      SampleSureRules: {},
      RelatedGoodsFormdata: {batch_list: [{goods_no: "", batch_no: "", batch_num: ""}]},
      RelatedGoodsRules: {
        goods_no: [
          { required: true, message: "请填写商品编号", trigger: "blur" }
        ],
        batch_no: [
          { required: true, message: "请输入批次号", trigger: "blur" }
        ],
        batch_num: [
          { required: true, message: "请输入生产数量", trigger: "blur" }
        ]
      },
      RecipeByBussinessFormdata: {submit_type: 1},
      RecipeByBussinessRules: {},
      AuditRecipeByXarkyFormdata: {submit_type: 1},
      AuditRecipeByXarkyRules: {},
      contrast_goods_name: "",
      contrast_package_name: ""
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
      GetDrawDesignByCondition(listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) { 
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$refs.table.doLayout();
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
      // 状态
      GetBaseDataByCondition({code_type: "draw_design_status"}).then(response => {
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
    // 新增
    handleAdd() {
      this.isPreview = false;
      this.dialogFormVisible = true;
      this.type = "新增";
      this.$nextTick(() => {
        this.formdata = Object.assign({arrange: "1", stability_test: "1", antiseptic_test: "1"}, {contrast_goods: {}});
        this.$refs["ruleForm"].resetFields();
      })
    },
    // 编辑
    handleEdit() {
      this.isPreview = false;
      this.dialogFormVisible = true;
      this.type = "编辑";
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.formdata = Object.assign({},this.activeTableRow);
        if(!this.formdata.contrast_goods) this.formdata.contrast_goods = {};
        this.formdata.goods_type = this.formdata.goods_type.toString();
        this.formdata.arrange = this.formdata.arrange.toString();
        this.formdata.stability_test = this.formdata.stability_test.toString();
        this.formdata.antiseptic_test = this.formdata.antiseptic_test.toString();
      })
    },
    // 删除
    handleDelete() {
      let msg = this.activeTableRow.status == 60 ? '产品已在打样中，确定删除吗？' : '确定删除吗？';
      this.$confirm(msg, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        DelDrawDesign({ id: this.activeTableRow.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "suceess",
              message: "删除成功"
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
      })
    },
    // 提交
    submitApply(type) {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          if(this.formdata.arrange=="0" && this.formdata.stability_test == "0" && this.formdata.antiseptic_test == "0" && this.formdata.other_content == "") {
            return this.$message({
              type: "error",
              message: "请选择需要完成内容"
            });
          }
          this.formdata.type = type;
          let formdata = Object.assign({}, this.formdata);
          if(formdata.type == 3) { // 审核
            this.dialogAuditFormVisible = true;
            this.isEditAudit = true;
            this.$nextTick(() => {
              this.auditFormdata = Object.assign({submit_type: 1}, {});
              this.$refs["auditRuleForm"].resetFields();
            })
            return;
          }
          if(this.type === "新增") {
            // 新增
            AddDrawDesign(formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.dialogFormVisible = false;
                this.getList();
                this.getInfo();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          }else {
            // 编辑
            EditDrawDesign(formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.dialogFormVisible = false;
                this.getList();
                this.getInfo();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          }
        } else {
          return false;
        }
      });
    },
    // 预览
    handleProofingPreview() {
      this.dialogFormVisible = true;
      this.isPreview = true;
      this.type = "预览";
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.formdata = Object.assign({},this.activeTableRow);
        if(!this.formdata.contrast_goods) this.formdata.contrast_goods = {};
        this.formdata.goods_type = this.formdata.goods_type.toString();
        this.formdata.arrange = this.formdata.arrange.toString();
        this.formdata.stability_test = this.formdata.stability_test.toString();
        this.formdata.antiseptic_test = this.formdata.antiseptic_test.toString();
      })
    },
    // 提交审核
    handleSubmitAudit() {
      this.$confirm("打样单确定提交审核吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
      .then(() => {
        SubmitAudit({design_id: this.activeTableRow.id}).then(response => {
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
    // 审核
    handleAudit() {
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
      if(this.isEditAudit) { // 编辑中的审核
        auditFormdata = Object.assign(this.formdata, this.auditFormdata);
        // 编辑
        EditDrawDesign(auditFormdata).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "审核成功"
            });
            this.dialogAuditFormVisible = false;
            this.dialogFormVisible = false;
            this.getList();
            this.getInfo();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      }else { // 列表中审核
        auditFormdata = Object.assign({}, this.auditFormdata);
        auditFormdata.design_id = this.activeTableRow.id;
        AuditDrawDesignByBusiness(auditFormdata).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "审核成功"
            });
            this.dialogAuditFormVisible = false;
            this.getList();
            this.getInfo();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        })
      }
    },
    // 反馈
    handleSampleFeedback() {
      this.dialogSampleFeedbackFormVisible = true;
      this.$nextTick(() => {
        this.SampleFeedbackFormdata = Object.assign({}, {});
        this.$refs["SampleFeedbackRuleForm"].resetFields();
      })
    },
    // 反馈提交
    submitSampleFeedbackApply(form) {
      this.$refs[form].validate(valid => {
        if(valid) {
          this.SampleFeedbackFormdata.design_id = this.activeTableRow.id;
          SampleFeedback(this.SampleFeedbackFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogSampleFeedbackFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    // 样品确认
    handleSampleSure() {
      this.dialogSampleSureFormVisible = true;
      this.$nextTick(() => {
        this.SampleSureFormdata = Object.assign({}, {});
        this.$refs["SampleSureRuleForm"].resetFields();
      })
    },
    // 样品确认提交
    submitSampleSureApply(submit_type) {
      this.SampleSureFormdata.design_id = this.activeTableRow.id;
      this.SampleSureFormdata.submit_type = submit_type;
      SampleConfirmation(this.SampleSureFormdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.dialogSampleSureFormVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    // 新增关联商品
    handleRelatedGoods() {
      this.dialogRelatedGoodsFormVisible = true;
      GetAllBatchByRecipeId({recipe_id: this.activeTableRow.recipe_id}).then(response => {
        if (response.data.res_status_code == 0) {
          if(response.data.res_content.length === 0) {
            this.RelatedGoodsFormdata = Object.assign({}, {batch_list: [{goods_no: "", batch_no: "", batch_num: ""}]});
          }else {
            this.RelatedGoodsFormdata = Object.assign({}, {batch_list: response.data.res_content});
          }
          this.RelatedGoodsFormdata.recipe_id  = this.activeTableRow.recipe_id;
          this.RelatedGoodsFormdata.recipe_no  = this.activeTableRow.recipe_no;
          this.RelatedGoodsFormdata.recipe_name = this.activeTableRow.recipe_name;
          this.$refs["RelatedGoodsRuleForm"].resetFields();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    handleAddRow() {
      this.RelatedGoodsFormdata.batch_list.push({ invoice_rate: "", invoice_origin_amount: "", invoice_image_url: "" });
    },
    handleDelRow(item) {
      let index = this.RelatedGoodsFormdata.batch_list.indexOf(item);
      if (index !== -1) {
          this.RelatedGoodsFormdata.batch_list.splice(index, 1);
      }
    },
    // 关联商品确认
    submitRelatedGoodsApply() {
      this.$refs["RelatedGoodsRuleForm"].validate(valid => {
        if(valid) {
          RelatedGoodsForRecipe(this.RelatedGoodsFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogRelatedGoodsFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    // 主管配方审核
    handleRecipeByBussiness() {
      this.dialogRecipeByBussinessFormVisible = true;
      this.$nextTick(() => {
        this.RecipeByBussinessFormdata = Object.assign({submit_type: 1}, {});
        this.$refs["RecipeByBussinessRuleForm"].resetFields();
      })
    },
    submitRecipeByBussiness() {
      this.RecipeByBussinessFormdata.design_id = this.activeTableRow.id;
      AuditRecipeByBusiness(this.RecipeByBussinessFormdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.dialogRecipeByBussinessFormVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    // Xarky配方审核
    handleAuditRecipeByXarky() {
      this.dialogAuditRecipeByXarkyFormVisible = true;
      this.$nextTick(() => {
        this.AuditRecipeByXarkyFormdata = Object.assign({submit_type: 1}, {});
        this.$refs["AuditRecipeByXarkyRuleForm"].resetFields();
      })
    },
    // Xarky配方审核确认
    submitAuditRecipeByXarky() {
      this.AuditRecipeByXarkyFormdata.design_id = this.activeTableRow.id;
      AuditRecipeByXarky(this.AuditRecipeByXarkyFormdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.dialogAuditRecipeByXarkyFormVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    // 打印打样单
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
      GetDrawDesignStatus({ design_id: row.id }).then(response => {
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
    // 预览配方
    handleShowRecipePreview() {
      // this.dialogEditRecipeVisible = Object.assign({},this.activeTableRow);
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
          this.editRecipeLoading = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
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

