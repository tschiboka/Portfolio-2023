import { registrar as noEmptyRowInJsxRegistrar } from './no-empty-row-in-jsx/NoEmptyRowInJsx.registrar.js'
import { registrar as noEmptyRowInObjectRegistrar } from './no-empty-row-in-object/NoEmptyRowInObject.registrar.js'
import { registrar as noRawSemanticJsxRegistrar } from './no-raw-semantic-jsx/NoRawSemanticJsx.registrar.js'
import { registrar as noQualifiedTypeRegistrar } from './no-qualified-type/NoQualifiedType.registrar.js'
import { registrar as noAdHocFileSuffixRegistrar } from './no-ad-hoc-file-suffix/NoAdHocFileSuffix.registrar.js'
import { registrar as noMisnamedPrimaryFileRegistrar } from './no-misnamed-primary-file/NoMisnamedPrimaryFile.registrar.js'
import { registrar as exactlyOneExportRegistrar } from './exactly-one-export/ExactlyOneExport.registrar.js'
import { registrar as roleExportNameRegistrar } from './role-export-name/RoleExportName.registrar.js'
import { registrar as noDefaultExportRegistrar } from './no-default-export/NoDefaultExport.registrar.js'
import { registrar as noMixedImportKindRegistrar } from './no-mixed-import-kind/NoMixedImportKind.registrar.js'
import { registrar as importOrderRegistrar } from './import-order/ImportOrder.registrar.js'
import { registrar as noDuplicateImportRegistrar } from './no-duplicate-import/NoDuplicateImport.registrar.js'
import { registrar as noDuplicateExportRegistrar } from './no-duplicate-export/NoDuplicateExport.registrar.js'
import { registrar as exportOrderRegistrar } from './export-order/ExportOrder.registrar.js'
import { registrar as noRawZindexRegistrar } from './no-raw-zindex/NoRawZIndex.registrar.js'
import { registrar as noRawColorRegistrar } from './no-raw-color/NoRawColor.registrar.js'
import { registrar as noMagicBreakpointRegistrar } from './no-magic-breakpoint/NoMagicBreakpoint.registrar.js'
import { registrar as noRawFontSizeRegistrar } from './no-raw-font-size/NoRawFontSize.registrar.js'
import { registrar as testNameVerbRegistrar } from './test-name-verb/TestNameVerb.registrar.js'
import { registrar as noSpecLocalDeclarationRegistrar } from './no-spec-local-declaration/NoSpecLocalDeclaration.registrar.js'
import { registrar as queriesExportShapeRegistrar } from './queries-export-shape/QueriesExportShape.registrar.js'
import { registrar as noBracedArrowBodyRegistrar } from './no-braced-arrow-body/NoBracedArrowBody.registrar.js'
import { registrar as validationMessageSourceRegistrar } from './validation-message-source/ValidationMessageSource.registrar.js'
import { registrar as resolverInSchemaRegistrar } from './resolver-in-schema/ResolverInSchema.registrar.js'
import { registrar as noInlineValidationLiteralRegistrar } from './no-inline-validation-literal/NoInlineValidationLiteral.registrar.js'
import { registrar as noLoopStatementRegistrar } from './no-loop-statement/NoLoopStatement.registrar.js'
import { registrar as todoTicketRefRegistrar } from './todo-ticket-ref/TodoTicketRef.registrar.js'
import { registrar as roleFilePascalRegistrar } from './role-file-pascal/RoleFilePascal.registrar.js'
import { registrar as predicateCaseRegistrar } from './predicate-case/PredicateCase.registrar.js'
import { registrar as aliasShapeRegistrar } from './alias-shape/AliasShape.registrar.js'
import { registrar as noReactNamespaceRegistrar } from './no-react-namespace/NoReactNamespace.registrar.js'
import { registrar as singleLocalTypeRegistrar } from './single-local-type/SingleLocalType.registrar.js'
import { registrar as noInterfaceRegistrar } from './no-interface/NoInterface.registrar.js'
import { registrar as regexpRegistryRegistrar } from './regexp-registry/RegexpRegistry.registrar.js'
import { registrar as matchingSpecRegistrar } from './matching-spec/MatchingSpec.registrar.js'
import { registrar as noDeepImportRegistrar } from './no-deep-import/NoDeepImport.registrar.js'
import { registrar as verbFirstNameRegistrar } from './verb-first-name/VerbFirstName.registrar.js'
import { registrar as roleFileFlowRegistrar } from './role-file-flow/RoleFileFlow.registrar.js'
import { registrar as roleCommentRegistrar } from './role-comment/RoleComment.registrar.js'
import { withPrefixedReports } from './prefixReports.js'
import { RuleRegistrar } from './types.js'

export const RuleRegistry: RuleRegistrar[] = [
    noEmptyRowInJsxRegistrar,
    noEmptyRowInObjectRegistrar,
    noRawSemanticJsxRegistrar,
    noAdHocFileSuffixRegistrar,
    noMisnamedPrimaryFileRegistrar,
    exactlyOneExportRegistrar,
    roleExportNameRegistrar,
    noDefaultExportRegistrar,
    noMixedImportKindRegistrar,
    importOrderRegistrar,
    noDuplicateImportRegistrar,
    noDuplicateExportRegistrar,
    exportOrderRegistrar,
    noRawZindexRegistrar,
    noRawColorRegistrar,
    noQualifiedTypeRegistrar,
    noMagicBreakpointRegistrar,
    noRawFontSizeRegistrar,
    testNameVerbRegistrar,
    noSpecLocalDeclarationRegistrar,
    noBracedArrowBodyRegistrar,
    queriesExportShapeRegistrar,
    validationMessageSourceRegistrar,
    resolverInSchemaRegistrar,
    noInlineValidationLiteralRegistrar,
    noLoopStatementRegistrar,
    todoTicketRefRegistrar,
    roleFilePascalRegistrar,
    predicateCaseRegistrar,
    aliasShapeRegistrar,
    noReactNamespaceRegistrar,
    singleLocalTypeRegistrar,
    noInterfaceRegistrar,
    regexpRegistryRegistrar,
    matchingSpecRegistrar,
    noDeepImportRegistrar,
    verbFirstNameRegistrar,
    roleFileFlowRegistrar,
    roleCommentRegistrar,
].map(withPrefixedReports)
