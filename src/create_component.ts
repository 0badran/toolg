import { fileType, targetPath, genOpts, config } from './context.js';
import { writeFiles } from '../utils/utils.js';

export default function generateComponent(name: string): void {
   const files: [string, string][] = [
      [`${targetPath}/components/${name}.${fileType}x`, `export default function ${name}(){
      return (
         <h1>${name}</h1>
      )}`],
   ];
   if (config.jest !== false) files.push(
      [`${targetPath}/components/${name}.test.${fileType}x`, `import {render, screen} from '@testing-library/react'
   import '@testing-library/jest-dom'
   import ${name} from './${name}';

   test("${name} renders successfully", () => {
      render(<${name}/>);
      const element = screen.getByText(/${name}/i);
      expect(element).toBeInTheDocument();
   });`],
   );
   writeFiles(files, genOpts);
}
